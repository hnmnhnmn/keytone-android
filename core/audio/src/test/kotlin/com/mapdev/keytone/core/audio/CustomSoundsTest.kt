package com.mapdev.keytone.core.audio

import androidx.test.core.app.ApplicationProvider
import com.mapdev.keytone.core.data.SoundCatalogRepository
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
}
