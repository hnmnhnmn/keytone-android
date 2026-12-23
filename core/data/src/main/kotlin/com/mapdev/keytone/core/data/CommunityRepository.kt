package com.mapdev.keytone.core.data

import com.mapdev.keytone.core.model.SoundReview
import com.mapdev.keytone.core.model.SoundStats
import kotlinx.coroutines.flow.Flow

interface CommunityRepository {
    val isAvailable: Boolean

    suspend fun stats(boardId: String): SoundStats

    fun reviews(boardId: String): Flow<List<SoundReview>>

    suspend fun setLiked(boardId: String, isLiked: Boolean)

    suspend fun sendReview(boardId: String, stars: Int, text: String)

    suspend fun deleteReview(boardId: String)

    suspend fun reportReview(boardId: String, authorId: String)
}
