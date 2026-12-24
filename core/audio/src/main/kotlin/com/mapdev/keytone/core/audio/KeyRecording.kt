package com.mapdev.keytone.core.audio

import java.nio.ByteBuffer
import java.nio.ByteOrder
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.roundToInt
import kotlin.math.sqrt

class KeyHit(
    val start: Int,
    val end: Int,
    val peak: Float,
    val peakAt: Int,
    val isRelease: Boolean,
)

object KeyRecording {
    const val MaxPresses = 24
    private const val SliceFrames = SampleRate / 10
    private const val FrameSize = SampleRate / 500
    private const val PrerollFrames = SampleRate * 3 / 1000
    private const val MinGapFrames = 25
    private const val ReleaseWindow = SampleRate / 4
    private const val ReleaseRatio = 0.6f
    private const val MinLevel = 0.006f
    private const val NoiseRatio = 5f
    private const val RiseRatio = 2.5f
    private const val RumbleHz = 70f
    private const val ClickHz = 200f
    private const val TargetPeak = 0.85f
    private const val PressCount = 8
    private const val ReleaseCount = 4
    private const val WideCount = 2
    private const val AttackFrames = SampleRate * 30 / 1000
    private const val ShortFrames = SampleRate * 45 / 1000

    fun findHits(samples: FloatArray): List<KeyHit> {
        val clicks = highPass(samples, ClickHz)
        val levels = FloatArray(samples.size / FrameSize) { frame ->
            var sum = 0f
            for (i in frame * FrameSize until (frame + 1) * FrameSize) sum += clicks[i] * clicks[i]
            sqrt(sum / FrameSize)
        }
        if (levels.size < MinGapFrames) return emptyList()
        val noise = levels.sorted()[levels.size / 5]
        val threshold = max(noise * NoiseRatio, MinLevel)
        val starts = mutableListOf<Int>()
        for (frame in levels.indices) {
            if (levels[frame] < threshold) continue
            if (starts.isNotEmpty() && frame - starts.last() < MinGapFrames) continue
            val from = max(0, frame - 5)
            var before = 0f
            for (i in from until frame) before = max(before, levels[i])
            if (levels[frame] > before * RiseRatio) starts += frame
        }
        val hits = mutableListOf<KeyHit>()
        var lastPress: KeyHit? = null
        starts.forEachIndexed { index, frame ->
            val start = max(0, frame * FrameSize - PrerollFrames)
            val next = starts.getOrNull(index + 1)
                ?.let { it * FrameSize - PrerollFrames } ?: samples.size
            val end = min(start + SliceFrames, next)
            var peak = 0f
            var peakAt = start
            for (i in start until end) {
                if (abs(samples[i]) > peak) {
                    peak = abs(samples[i])
                    peakAt = i
                }
            }
            val press = lastPress
            val isRelease = press != null &&
                start - press.start < ReleaseWindow && peak < press.peak * ReleaseRatio
            val hit = KeyHit(start, end, peak, peakAt, isRelease)
            hits += hit
            if (!isRelease) lastPress = hit
        }
        return hits
    }

    fun removeRumble(samples: ShortArray): FloatArray =
        highPass(highPass(FloatArray(samples.size) { samples[it] / 32768f }, RumbleHz), RumbleHz)

    private fun highPass(samples: FloatArray, cutoff: Float): FloatArray {
        val output = FloatArray(samples.size)
        val keep = 1f / (1f + 2f * PI.toFloat() * cutoff / SampleRate)
        var previous = 0f
        var filtered = 0f
        for (i in samples.indices) {
            filtered = keep * (filtered + samples[i] - previous)
            previous = samples[i]
            output[i] = filtered
        }
        return output
    }

    fun buildBank(samples: FloatArray, hits: List<KeyHit>): ShortArray? {
        val allPresses = hits.filterNot(KeyHit::isRelease)
        if (allPresses.isEmpty()) return null
        val presses = allPresses.filter { it.peakAt - it.start < AttackFrames }
            .ifEmpty { allPresses }
        val median = presses.map(KeyHit::peak).sorted()[presses.size / 2]
        val typical = presses.sortedBy { abs(it.peak - median) }.take(PressCount)
            .sortedBy(KeyHit::start)
        val loud = presses.sortedByDescending(KeyHit::peak).take(WideCount)
        val releases = hits.filter(KeyHit::isRelease)
        val output = ShortArray(SliceFrames * (PressCount + ReleaseCount + WideCount * 2) + 1)
        fun write(slot: Int, hit: KeyHit, median: Float, limit: Int = SliceFrames) {
            val level = TargetPeak * (hit.peak / median).pow(0.3f)
            val gain = min(level, 0.95f) / max(hit.peak, 1e-4f)
            val length = min(hit.end - hit.start, limit)
            val fadeIn = SampleRate / 1000
            val fadeOut = max(length - AttackFrames, length / 2)
            for (i in 0 until length) {
                val tail = min(1f, (length - i) / fadeOut.toFloat())
                val fade = min(1f, i / fadeIn.toFloat()) * tail * tail
                val value = samples[hit.start + i] * gain * fade * Short.MAX_VALUE
                output[slot * SliceFrames + i] = value.roundToInt().toShort()
            }
        }
        repeat(PressCount) { write(it, typical[it % typical.size], median) }
        val releaseMedian = releases.map(KeyHit::peak).sorted().getOrNull(releases.size / 2)
        repeat(ReleaseCount) {
            val slot = PressCount + it
            if (releaseMedian != null) {
                write(slot, releases[it % releases.size], releaseMedian)
            } else {
                write(slot, typical[it % typical.size], median, ShortFrames)
            }
        }
        repeat(WideCount * 2) {
            write(PressCount + ReleaseCount + it, loud[it % loud.size], median)
        }
        return output
    }

    fun toWav(samples: ShortArray, channels: Int = 1): ByteArray {
        val size = samples.size * 2
        val buffer = ByteBuffer.allocate(44 + size).order(ByteOrder.LITTLE_ENDIAN)
        buffer.put("RIFF".toByteArray()).putInt(36 + size).put("WAVEfmt ".toByteArray())
        buffer.putInt(16).putShort(1).putShort(channels.toShort())
        buffer.putInt(SampleRate).putInt(SampleRate * 2 * channels)
        buffer.putShort((2 * channels).toShort()).putShort(16)
        buffer.put("data".toByteArray()).putInt(size)
        samples.forEach(buffer::putShort)
        return buffer.array()
    }
}
