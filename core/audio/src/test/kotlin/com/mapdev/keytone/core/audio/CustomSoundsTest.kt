package com.mapdev.keytone.core.audio

import androidx.test.core.app.ApplicationProvider
import com.mapdev.keytone.core.data.SoundCatalogRepository
import com.mapdev.keytone.core.model.KeyboardBuild
import dev.sautao.productbase.core.common.log.NoOpLogger
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner

@RunWith(RobolectricTestRunner::class)
class CustomSoundsTest {
    private fun repository() =
        SoundCatalogRepository(ApplicationProvider.getApplicationContext(), NoOpLogger())

    @Test
    fun savedSoundsSurviveARestartUntilDeleted() = runBlocking {
        val wav = KeyRecording.toWav(ShortArray(100) { it.toShort() })
        val repository = repository()
        val id = repository.addSound("Desk", "hh", wav).id
        repository.renameSound(id, "Office")

        val reopened = repository()
        val board = reopened.catalog.value.board(id)
        assertEquals("Office", board.name)
        assertEquals("file:///android_asset/previews/hh.webp", board.previewUri)
        assertEquals("Office", reopened.catalog.value.banks.getValue(id).name)
        assertArrayEquals(wav, reopened.readBank(id))

        reopened.deleteSound(id)
        val catalog = repository().catalog.value
        assertFalse(id in catalog.banks)
        assertEquals("air75", catalog.board(id).id)
    }

    @Test
    fun savedBuildsKeepTheirPartsAndCanBeReplaced() = runBlocking {
        val wav = KeyRecording.toWav(ShortArray(100) { it.toShort() })
        val repository = repository()
        val first = repository.saveBuild("One", KeyboardBuild(), wav)
        val other = repository.addSound("Desk", "hh", wav)
        val edited = KeyboardBuild(foam = 9)
        val second = repository.saveBuild("Two", edited, wav, replacedId = first.id)
        repository.deleteSound(first.id)

        val sounds = repository().customSounds.value
        assertEquals(listOf(other.id, second.id), sounds.map { it.id })
        assertEquals(edited, sounds.last().build)
        sounds.forEach { repository.deleteSound(it.id) }
    }
}
