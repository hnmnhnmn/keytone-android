package com.mapdev.keytone.core.model

import androidx.compose.runtime.Immutable
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json

@Immutable
@Serializable
data class SoundBank(
    val name: String,
    val type: String,
    val color: String,
    val credit: String = "",
    val source: String = "",
    val gain: Float = DefaultGain,
) {
    companion object {
        const val DefaultGain = 0.83f
    }
}

@Immutable
@Serializable
data class Board(
    val id: String,
    val brand: String,
    val name: String,
    val color: String,
    val size: String,
    val banks: List<String>,
    val picture: String = id,
) {
    val isCustom: Boolean get() = CustomSound.isCustom(id)
    val previewUri: String get() = "file:///android_asset/previews/$picture.webp"
}

@Immutable
@Serializable
data class SoundCatalog(
    val boards: List<Board>,
    val banks: Map<String, SoundBank>,
) {
    fun board(id: String): Board =
        boards.firstOrNull { it.id == id } ?: boards.first { !it.isCustom }

    fun bankIdFor(board: Board, preferred: String): String =
        preferred.takeIf { it in board.banks } ?: board.banks.first()

    fun withCustomSounds(sounds: List<CustomSound>): SoundCatalog {
        val pictures = boards.associateBy(Board::id)
        val customBoards = sounds.map {
            Board(
                id = it.id,
                brand = "",
                name = it.name,
                color = "",
                size = "",
                banks = listOf(it.id),
                picture = it.picture,
            )
        }
        val customBanks = sounds.associate {
            val color = pictures[it.picture]?.let { board -> banks[board.banks.first()]?.color }
            it.id to SoundBank(name = it.name, type = "", color = color ?: DefaultColor)
        }
        return SoundCatalog(customBoards + boards, banks + customBanks)
    }

    fun search(query: String): List<Board> {
        val words = query.trim().lowercase().split(' ').filter(String::isNotBlank)
        if (words.isEmpty()) return boards
        return boards.filter { board ->
            val text = buildString {
                append(board.brand, ' ', board.name, ' ', board.color, ' ', board.size)
                board.banks.mapNotNull(banks::get).forEach { append(' ', it.name, ' ', it.type) }
            }.lowercase()
            words.all(text::contains)
        }
    }

    companion object {
        private const val DefaultColor = "#9E9E9E"
        private val json = Json { ignoreUnknownKeys = true }

        fun parse(text: String): SoundCatalog = json.decodeFromString(text)
    }
}

@Immutable
@Serializable
data class AmbienceLoop(
    val id: String,
    val start: Double,
    val seconds: Double,
) {
    companion object {
        private val json = Json { ignoreUnknownKeys = true }

        fun parseList(text: String): List<AmbienceLoop> = json.decodeFromString(text)
    }
}
