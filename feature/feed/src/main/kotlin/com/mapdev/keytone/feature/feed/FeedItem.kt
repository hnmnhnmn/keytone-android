package com.mapdev.keytone.feature.feed

import androidx.compose.runtime.Immutable
import com.mapdev.keytone.core.model.Board
import com.mapdev.keytone.core.model.BuildRecipes
import com.mapdev.keytone.core.model.CustomSound
import com.mapdev.keytone.core.model.NamedBuild
import com.mapdev.keytone.core.model.SoundCatalog

private const val BoardsPerBuild = 2

@Immutable
sealed interface FeedItem {
    val id: String

    data class Sound(val board: Board) : FeedItem {
        override val id: String get() = board.id
    }

    data class Build(
        override val id: String,
        val named: NamedBuild,
        val price: String?,
        val savedId: String?,
    ) : FeedItem

    fun isFor(boardId: String): Boolean =
        id == boardId || (this is Build && savedId == boardId)
}

fun feedItems(catalog: SoundCatalog, customSounds: List<CustomSound>): List<FeedItem> {
    val saved = customSounds.mapNotNull { sound ->
        sound.build?.let { NamedBuild(sound.name, it) to sound.id }
    }
    val recipes = BuildRecipes.all.map { recipe ->
        FeedItem.Build(
            id = "builds/${recipe.named.name}",
            named = recipe.named,
            price = recipe.priceText,
            savedId = saved.firstOrNull { it.first == recipe.named }?.second,
        )
    }
    val shownIds = recipes.mapNotNull { it.savedId }.toSet()
    val savedById = saved.associate { (named, id) -> id to named }
    val (custom, boards) = catalog.boards.partition { it.isCustom }
    val mine = custom.filterNot { it.id in shownIds }.map { board ->
        savedById[board.id]?.let { FeedItem.Build(board.id, it, price = null, savedId = board.id) }
            ?: FeedItem.Sound(board)
    }
    val groups = boards.chunked(BoardsPerBuild)
    val mixed = groups.flatMapIndexed { index, group ->
        group.map(FeedItem::Sound) + listOfNotNull(recipes.getOrNull(index))
    }
    return mine + mixed + recipes.drop(groups.size)
}
