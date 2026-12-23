package com.mapdev.keytone.core.data

import android.content.Context
import com.google.firebase.FirebaseApp
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.AggregateField
import com.google.firebase.firestore.AggregateSource
import com.google.firebase.firestore.DocumentReference
import com.google.firebase.firestore.DocumentSnapshot
import com.google.firebase.firestore.FieldValue
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.Query
import com.mapdev.keytone.core.model.SoundReview
import com.mapdev.keytone.core.model.SoundStats
import dagger.hilt.android.qualifiers.ApplicationContext
import javax.inject.Inject
import javax.inject.Singleton
import kotlinx.coroutines.async
import kotlinx.coroutines.channels.awaitClose
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.callbackFlow
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.tasks.await

@Singleton
class FirebaseCommunityRepository @Inject constructor(
    @param:ApplicationContext private val context: Context,
) : CommunityRepository {
    private val auth by lazy { FirebaseAuth.getInstance() }
    private val firestore by lazy { FirebaseFirestore.getInstance() }
    private val signInLock = Mutex()

    override val isAvailable: Boolean
        get() = FirebaseApp.getApps(context).isNotEmpty()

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
        val listener = comments(boardId)
            .orderBy(CreatedAt, Query.Direction.DESCENDING)
            .limit(MaxReviews)
            .addSnapshotListener { snapshot, error ->
                when {
                    error != null -> close(error)
                    snapshot != null -> trySend(snapshot.documents.mapNotNull(::review))
                }
            }
        awaitClose(listener::remove)
    }

    override suspend fun setLiked(boardId: String, isLiked: Boolean) {
        val like = likes(boardId).document(signIn())
        if (isLiked) like.set(stamp()).await() else like.delete().await()
    }

    override suspend fun sendReview(boardId: String, stars: Int, text: String) {
        write(comments(boardId).document(signIn()), stamp() + mapOf(Stars to stars, Text to text))
    }

    override suspend fun deleteReview(boardId: String) {
        val review = comments(boardId).document(signIn())
        firestore.runTransaction { it.delete(review) }.await()
    }

    override suspend fun reportReview(boardId: String, authorId: String) {
        val user = signIn()
        write(comments(boardId).document(authorId).collection("reports").document(user), stamp())
    }

    // A transaction fails while offline; a plain set would wait forever and send later.
    private suspend fun write(document: DocumentReference, data: Map<String, Any>) {
        firestore.runTransaction { it.set(document, data) }.await()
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
            isMine = document.id == auth.currentUser?.uid,
        )
    }

    private suspend fun signIn(): String = signInLock.withLock {
        val user = auth.currentUser ?: auth.signInAnonymously().await().user
        checkNotNull(user).uid
    }

    private fun sound(boardId: String) = firestore.collection("sounds").document(boardId)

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
