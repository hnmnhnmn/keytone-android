package com.mapdev.keytone.core.model

import androidx.compose.runtime.Immutable

@Immutable
data class SoundStats(
    val likes: Long,
    val reviews: Long,
    val rating: Double?,
)

@Immutable
data class SoundReview(
    val authorId: String,
    val stars: Int,
    val text: String,
    val createdAt: Long,
    val isMine: Boolean,
) {
    val authorNumber: Int get() = authorId.hashCode().mod(9000) + 1000

    companion object {
        const val MaxStars = 5
        const val MaxLength = 300

        fun hiddenKey(boardId: String, authorId: String): String = "$boardId/$authorId"
    }
}
