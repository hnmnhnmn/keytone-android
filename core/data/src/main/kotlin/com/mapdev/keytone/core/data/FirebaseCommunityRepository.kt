package com.mapdev.keytone.core.data

import com.google.firebase.firestore.AggregateField
import com.google.firebase.firestore.AggregateSource
import com.google.firebase.firestore.DocumentSnapshot
import com.google.firebase.firestore.FieldValue
import com.google.firebase.firestore.MetadataChanges
import com.google.firebase.firestore.Query
import com.mapdev.keytone.core.model.SoundReview
import com.mapdev.keytone.core.model.SoundStats
import java.io.IOException
import javax.inject.Inject
import javax.inject.Singleton
import kotlinx.coroutines.async
import kotlinx.coroutines.channels.awaitClose
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.callbackFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.tasks.await

@Singleton
class FirebaseCommunityRepository @Inject constructor(
    private val backend: FirebaseBackend,
) : CommunityRepository {
    override val isAvailable: Boolean
        get() = backend.isAvailable

    override suspend fun stats(boardId: String): SoundStats = coroutineScope {
        val average = AggregateField.average(Stars)
        val likes = async {
            likes(boardId).count().get(AggregateSource.SERVER).await().count
        }
        val reviews = comments(boardId)
            .aggregate(AggregateField.count(), average)
            .get(AggregateSource.SERVER)
            .await()
        SoundStats(
            likes = likes.await(),
            reviews = reviews.count,
            rating = reviews.get(average),
        )
    }

    override fun reviews(boardId: String): Flow<List<SoundReview>> = callbackFlow {
        val offlineTimeout = launch {
            delay(FirebaseBackend.ServerTimeoutMs)
            close(IOException("The server did not answer"))
        }
        val listener = comments(boardId)
            .orderBy(CreatedAt, Query.Direction.DESCENDING)
            .limit(MaxReviews)
            .addSnapshotListener(MetadataChanges.INCLUDE) { snapshot, error ->
                when {
                    error != null -> close(error)
                    snapshot == null -> Unit
                    snapshot.isEmpty && snapshot.metadata.isFromCache -> Unit
                    else -> {
                        offlineTimeout.cancel()
                        trySend(snapshot.documents.mapNotNull(::review))
                    }
                }
            }
        awaitClose(listener::remove)
    }

    override suspend fun setLiked(boardId: String, isLiked: Boolean) {
        val like = likes(boardId).document(backend.signIn())
        if (isLiked) like.set(stamp()).await() else like.delete().await()
    }

    override suspend fun sendReview(boardId: String, stars: Int, text: String) {
        val review = comments(boardId).document(backend.signIn())
        backend.commit(review) { it.set(review, stamp() + mapOf(Stars to stars, Text to text)) }
    }

    override suspend fun deleteReview(boardId: String) {
        val review = comments(boardId).document(backend.signIn())
        backend.commit(review) { it.delete(review) }
    }

    override suspend fun reportReview(boardId: String, authorId: String) {
        val user = backend.signIn()
        val review = comments(boardId).document(authorId)
        val report = review.collection("reports").document(user)
        backend.commit(review) { it.set(report, stamp()) }
    }

    private fun review(document: DocumentSnapshot): SoundReview? {
        val createdAt = document.getTimestamp(
            CreatedAt,
            DocumentSnapshot.ServerTimestampBehavior.ESTIMATE,
        ) ?: return null
        return SoundReview(
            authorId = document.id,
            stars = document.getLong(Stars)?.toInt() ?: return null,
            text = document.getString(Text).orEmpty(),
            createdAt = createdAt.toDate().time,
            isMine = document.id == backend.userId,
        )
    }

    private fun sound(boardId: String) = backend.firestore.collection("sounds").document(boardId)

    private fun likes(boardId: String) = sound(boardId).collection("likes")

    private fun comments(boardId: String) = sound(boardId).collection("comments")

    private fun stamp(): Map<String, Any> = mapOf(CreatedAt to FieldValue.serverTimestamp())

    private companion object {
        const val CreatedAt = "createdAt"
        const val Stars = "stars"
        const val Text = "text"
        const val MaxReviews = 100L
    }
}
