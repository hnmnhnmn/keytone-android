package com.mapdev.keytone.core.audio

import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.exp
import kotlin.math.sin
import kotlin.random.Random
import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class KeyRecordingTest {
    private val random = Random(3)

    private fun recording(clicks: List<Pair<Double, Float>>, noise: Float): FloatArray {
        val samples = FloatArray(SampleRate * 6) { i ->
            (random.nextFloat() * 2 - 1) * noise + 0.1f * sin(2 * PI * 30 * i / SampleRate).toFloat()
        }
        clicks.forEach { (seconds, level) ->
            val start = (seconds * SampleRate).toInt()
            for (i in 0 until SampleRate / 12) {
                val decay = exp(-i / (SampleRate * 0.008))
                samples[start + i] += (level * decay * sin(2 * PI * 1800 * i / SampleRate)).toFloat()
            }
        }
        val shorts = ShortArray(samples.size) { (samples[it] * Short.MAX_VALUE).toInt().toShort() }
        return KeyRecording.removeRumble(shorts)
    }

    @Test
    fun separatesPressesFromReleases() {
        val clicks = (0 until 9).flatMap {
            listOf(0.4 + it * 0.55 to 0.4f, 0.51 + it * 0.55 to 0.1f)
        }
        val hits = KeyRecording.findHits(recording(clicks, noise = 0.004f))
        assertEquals(9, hits.count { !it.isRelease })
        assertEquals(9, hits.count { it.isRelease })
        hits.zip(clicks).forEach { (hit, click) ->
            assertEquals(click.first, hit.start / SampleRate.toDouble(), 0.006)
        }
    }

    @Test
    fun quietRecordingsStillMakeALoudBank() {
        val samples = recording(listOf(1.0 to 0.05f, 2.0 to 0.06f), noise = 0.001f)
        val bank = KeyRecording.buildBank(samples, KeyRecording.findHits(samples))!!
        val slice = SampleRate / 10
        repeat(16) { index ->
            val peak = (index * slice until (index + 1) * slice).maxOf { abs(bank[it].toInt()) }
            assertTrue("slice $index: $peak", peak in 24_000..32_000)
        }
        assertArrayEquals(bank, WavReader.readMono16(KeyRecording.toWav(bank)))
    }

    @Test
    fun roomNoiseFadesOutAfterEachClick() {
        val samples = recording(List(8) { 0.4 + it * 0.5 to 0.3f }, noise = 0.02f)
        val bank = KeyRecording.buildBank(samples, KeyRecording.findHits(samples))!!
        val slice = SampleRate / 10
        repeat(8) { index ->
            val tail = (index * slice + slice * 8 / 10 until (index + 1) * slice)
                .maxOf { abs(bank[it].toInt()) }
            assertTrue("slice $index: $tail", tail < 400)
        }
    }

    @Test
    fun steadyNoiseHasNoHits() {
        val samples = recording(emptyList(), noise = 0.05f)
        val hits = KeyRecording.findHits(samples)
        assertTrue(hits.isEmpty())
        assertNull(KeyRecording.buildBank(samples, hits))
    }
}
