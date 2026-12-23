package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.model.SoundCatalog
import java.io.File
import kotlin.math.abs
import kotlin.random.Random
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class SoundAssetsTest {
    private val assets = File("../data/src/main/assets")
    private val catalog = SoundCatalog.parse(File(assets, "catalog.json").readText())

    @Test
    fun everyBankPlaysEveryKind() {
        val space = KeyMap.sound("Space")
        val keys = listOf(KeyMap.sound("KeyA"), KeyMap.sound("Enter"), space)
        catalog.banks.forEach { (id, bank) ->
            val samples = WavReader.readMono16(File(assets, "audio/$id.wav").readBytes())
            keys.forEach { key ->
                val renderer = SoundRenderer(48_000, Random(1))
                renderer.press(BankSamples(samples, bank.gain), key, up = false)
                val output = FloatArray(4_800 * 2)
                renderer.render(output, 4_800)
                val peak = output.maxOf { abs(it) }
                assertTrue("$id is silent", peak > 0.001f)
                assertTrue("$id clips", peak <= 1f)
            }
        }
    }

    @Test
    fun voicesEnd() {
        val renderer = SoundRenderer(48_000)
        val samples = ShortArray(SampleRate * 2) { 1_000 }
        renderer.press(BankSamples(samples, 1f), KeyMap.sound("KeyA"), up = false)
        repeat(3) { renderer.render(FloatArray(9_600), 4_800) }
        assertTrue(renderer.isSilent)
    }

    @Test
    fun catalogIsComplete() {
        assertEquals(catalog.boards.size, catalog.boards.distinctBy { it.id }.size)
        catalog.boards.forEach { board ->
            assertTrue(File(assets, "previews/${board.id}.webp").exists())
            assertTrue(board.banks.isNotEmpty() && catalog.banks.keys.containsAll(board.banks))
        }
        assertEquals("air75", catalog.search("nuphy red air75").first().id)
        assertTrue(catalog.search("zzzz").isEmpty())
    }
}
