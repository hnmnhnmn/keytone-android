package com.mapdev.keytone.feature.feed

import com.mapdev.keytone.core.model.BuildRecipes
import com.mapdev.keytone.core.model.CustomSound
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.SoundCatalog
import java.io.File
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class FeedItemTest {
    private val base =
        SoundCatalog.parse(File("../../core/data/src/main/assets/catalog.json").readText())

    private fun items(vararg sounds: CustomSound) =
        feedItems(base.withCustomSounds(sounds.toList()), sounds.toList())

    @Test
    fun everyBoardAndRecipeAppearsOnce() {
        val items = items()
        assertEquals(base.boards.size + BuildRecipes.all.size, items.size)
        assertEquals(items.size, items.map(FeedItem::id).toSet().size)
        assertTrue(items[2] is FeedItem.Build)
    }

    @Test
    fun savedRecipeStaysOnItsOwnPage() {
        val named = BuildRecipes.all.first().named
        val id = CustomSound.newId()
        val items = items(CustomSound(id, named.name, KeyboardBuild.Picture, named.build))
        assertEquals(items().size, items.size)
        assertEquals(named, (items.single { it.isFor(id) } as FeedItem.Build).named)
    }

    @Test
    fun ownBuildsAndRecordingsComeFirst() {
        val build = CustomSound(CustomSound.newId(), "Mine", KeyboardBuild.Picture, KeyboardBuild())
        val recording = CustomSound(CustomSound.newId() + "x", "Desk", base.boards.first().id)
        val items = items(build, recording)
        assertTrue(items[0] is FeedItem.Build && items[0].isFor(build.id))
        assertTrue(items[1] is FeedItem.Sound && items[1].isFor(recording.id))
    }
}
