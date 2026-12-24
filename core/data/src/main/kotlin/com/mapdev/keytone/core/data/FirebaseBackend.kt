package com.mapdev.keytone.core.data

import android.content.Context
import com.google.firebase.FirebaseApp
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.DocumentReference
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.Transaction
import dagger.hilt.android.qualifiers.ApplicationContext
import java.io.IOException
import java.util.concurrent.atomic.AtomicBoolean
import javax.inject.Inject
import javax.inject.Singleton
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.tasks.await
import kotlinx.coroutines.withTimeoutOrNull

@Singleton
class FirebaseBackend @Inject constructor(
    @param:ApplicationContext private val context: Context,
) {
    private val auth by lazy { FirebaseAuth.getInstance() }
    private val signInLock = Mutex()

    val firestore: FirebaseFirestore by lazy { FirebaseFirestore.getInstance() }

    val isAvailable: Boolean
        get() = FirebaseApp.getApps(context).isNotEmpty()

    val userId: String?
        get() = auth.currentUser?.uid

    suspend fun signIn(): String = signInLock.withLock {
        val user = auth.currentUser ?: auth.signInAnonymously().await().user
        checkNotNull(user).uid
    }

    // Writes started while offline are sent later, even after the user was told they failed.
    // Reading first needs an answer from the server, so nothing is written after the timeout.
    suspend fun commit(document: DocumentReference, change: (Transaction) -> Unit) {
        val isExpired = AtomicBoolean(false)
        val task = firestore.runTransaction {
            it.get(document)
            check(!isExpired.get()) { "The change timed out" }
            change(it)
        }
        val isDone = withTimeoutOrNull(ServerTimeoutMs) {
            task.await()
            true
        }
        if (isDone == null) {
            isExpired.set(true)
            throw IOException("The server did not answer")
        }
    }

    companion object {
        const val ServerTimeoutMs = 10_000L
    }
}
