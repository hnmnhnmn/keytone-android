package com.mapdev.keytone.core.data

import com.google.firebase.firestore.DocumentSnapshot
import com.google.firebase.firestore.FieldValue
import com.google.firebase.firestore.Query
import com.google.firebase.firestore.Source
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.NamedBuild
import com.mapdev.keytone.core.model.SharedBuild
import java.io.IOException
import javax.inject.Inject
import javax.inject.Singleton
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.tasks.await
import kotlinx.coroutines.withTimeoutOrNull

@Singleton
class FirebaseSharedBuildRepository @Inject constructor(
    private val backend: FirebaseBackend,
) : SharedBuildRepository {
    private val _builds = MutableStateFlow<List<SharedBuild>?>(null)
    override val builds: StateFlow<List<SharedBuild>?> = _builds.asStateFlow()

    private val _hasMore = MutableStateFlow(false)
    override val hasMore: StateFlow<Boolean> = _hasMore.asStateFlow()

    private var lastDocument: DocumentSnapshot? = null

    override val isAvailable: Boolean
        get() = backend.isAvailable

    override suspend fun refresh() {
        val size = maxOf(PageSize, _builds.value.orEmpty().size.toLong())
        _builds.value = load(newest(), size)
    }

    override suspend fun loadMore() {
        val last = lastDocument ?: return
        val next = load(newest().startAfter(last), PageSize)
        _builds.update { (it.orEmpty() + next).distinctBy(SharedBuild::id) }
    }

    private suspend fun load(query: Query, size: Long): List<SharedBuild> {
        val page = withTimeoutOrNull(FirebaseBackend.ServerTimeoutMs) {
            query.limit(size).get(Source.SERVER).await()
        } ?: throw IOException("The server did not answer")
        lastDocument = page.documents.lastOrNull()
        _hasMore.value = page.size() >= size
        return page.documents.mapNotNull(::sharedBuild)
    }

    private fun newest() = collection().orderBy(CreatedAt, Query.Direction.DESCENDING)

    override suspend fun publish(named: NamedBuild) {
        val user = backend.signIn()
        val code = named.build.toCode()
        val document = collection().document("${user}_$code")
        val fields = mapOf(
            Owner to user,
            Name to named.name,
            Code to code,
            CreatedAt to FieldValue.serverTimestamp(),
        )
        backend.commit(document) { it.set(document, fields) }
        val shared = SharedBuild(document.id, named, System.currentTimeMillis(), isMine = true)
        _builds.update { builds ->
            builds?.let { listOf(shared) + it.filterNot { build -> build.id == shared.id } }
        }
    }

    override suspend fun remove(id: String) {
        val document = collection().document(id)
        backend.commit(document) { it.delete(document) }
        _builds.update { builds -> builds?.filterNot { it.id == id } }
    }

    override suspend fun report(id: String) {
        val user = backend.signIn()
        val document = collection().document(id)
        val report = document.collection("reports").document(user)
        backend.commit(document) {
            it.set(report, mapOf(CreatedAt to FieldValue.serverTimestamp()))
        }
    }

    private fun sharedBuild(document: DocumentSnapshot): SharedBuild? {
        val code = document.getString(Code) ?: return null
        val name = document.getString(Name)?.trim().orEmpty()
        val build = KeyboardBuild.fromCode(code) ?: return null
        if (name.isEmpty()) return null
        return SharedBuild(
            id = document.id,
            named = NamedBuild(name.take(NamedBuild.MaxNameLength), build),
            createdAt = document.getTimestamp(CreatedAt)?.toDate()?.time ?: return null,
            isMine = document.getString(Owner) == backend.userId,
        )
    }

    private fun collection() = backend.firestore.collection("builds")

    private companion object {
        const val Owner = "owner"
        const val Name = "name"
        const val Code = "code"
        const val CreatedAt = "createdAt"
        const val PageSize = 20L
    }
}
