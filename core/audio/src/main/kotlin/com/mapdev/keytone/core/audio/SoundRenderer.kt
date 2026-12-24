package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.model.SoundBank
import java.util.concurrent.ConcurrentLinkedQueue
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.exp
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.sign
import kotlin.math.sin
import kotlin.math.tanh
import kotlin.random.Random

const val SampleRate = 44_100

enum class BankLayout(
    val channels: Int,
    val sliceFrames: Int,
    val playFrames: Int,
    val columns: Int,
) {
    Recorded(channels = 1, sliceFrames = 4_410, playFrames = 4_233, columns = 8),
    Built(channels = 2, sliceFrames = 11_025, playFrames = 11_020, columns = 8),
}

class BankSamples(
    val samples: ShortArray,
    val gain: Float = SoundBank.DefaultGain,
    val layout: BankLayout = BankLayout.Recorded,
)

class LoopSamples(
    val id: String,
    val samples: ShortArray,
    val startFrame: Int,
    val frameCount: Int,
)

class SoundRenderer(
    outputRate: Int,
    private val random: Random = Random.Default,
) {
    @Volatile
    var volume = 0.74f

    @Volatile
    var loopVolume = 0.5f

    @Volatile
    var loopPlaying = false

    @Volatile
    var loop: LoopSamples? = null

    private class Voice(
        val samples: ShortArray,
        val isStereo: Boolean,
        var position: Double,
        val end: Double,
        val speed: Double,
        val left: Float,
        val right: Float,
    )

    private val step = SampleRate.toDouble() / outputRate
    private val rateScale = SampleRate.toFloat() / outputRate
    private val attack = 1f - exp(-1f / (0.002f * outputRate))
    private val release = 1f - exp(-1f / (0.08f * outputRate))
    private val pending = ConcurrentLinkedQueue<Voice>()
    private val voices = ArrayList<Voice>(MaxVoices)
    private var envelope = 0f
    private var currentLoop: LoopSamples? = null
    private var loopPosition = 0.0
    private var loopGain = 0f

    @Volatile
    private var lastVariation = 0

    val isSilent: Boolean
        get() = voices.isEmpty() && pending.isEmpty() && (currentLoop == null || loopGain == 0f)

    fun press(bank: BankSamples, key: KeySound, up: Boolean) {
        if (volume <= 0f || pending.size >= MaxPending) return
        val layout = bank.layout
        val isBuilt = layout == BankLayout.Built
        val index = if (isBuilt) builtSliceIndex(key, up) else sliceIndex(key, up)
        val speed = if (isBuilt) {
            1 + (key.hash % 19 - 9) * 0.0008 + random.nextDouble(-0.004, 0.004)
        } else {
            val base = when {
                key.space -> 0.9
                key.wide -> 0.952
                else -> 1.0
            }
            base + (key.hash % 19 - 9) * 0.004 +
                random.nextDouble(-0.022, 0.022) + if (up) 0.065 else 0.0
        }
        val level = when {
            up -> 0.32f
            key.space -> 1.06f
            else -> 0.9f
        }
        val gain = bank.gain * level * (0.94f + random.nextFloat() * 0.11f) / Short.MAX_VALUE
        val angle = (key.pan + 1f) * PI.toFloat() / 4f
        val start = index * layout.sliceFrames.toDouble()
        val end = min(start + layout.playFrames, bank.samples.size / layout.channels - 1.0)
        if (start >= end) return
        pending.add(
            Voice(
                samples = bank.samples,
                isStereo = layout.channels == 2,
                position = start,
                end = end,
                speed = speed * step,
                left = gain * cos(angle),
                right = gain * sin(angle),
            ),
        )
    }

    fun sliceIndex(key: KeySound, up: Boolean): Int = when {
        up -> 8 + ((key.hash + random.nextInt(4)) % 4).toInt()
        key.space -> 14 + random.nextInt(2)
        key.wide -> 12 + random.nextInt(2)
        else -> ((key.hash + random.nextInt(3)) % 8).toInt()
    }

    fun builtSliceIndex(key: KeySound, up: Boolean): Int {
        val columns = BankLayout.Built.columns
        if (up) return columns * VariationCount + key.column(columns)
        lastVariation = (lastVariation + 1 + random.nextInt(VariationCount - 1)) % VariationCount
        val wide = columns * (VariationCount + 1)
        return when {
            key.space -> wide + 4 + lastVariation
            key.wide -> wide + (if (key.pan > 0) 2 else 0) + lastVariation % 2
            else -> key.column(columns) * VariationCount + lastVariation
        }
    }

    fun render(output: FloatArray, frames: Int) {
        output.fill(0f, 0, frames * 2)
        while (true) {
            val voice = pending.poll() ?: break
            if (voices.size >= MaxVoices) voices.removeAt(0)
            voices.add(voice)
        }
        for (i in voices.indices.reversed()) {
            if (mixVoice(voices[i], output, frames)) voices.removeAt(i)
        }
        compress(output, frames)
        mixLoop(output, frames)
        for (i in 0 until frames * 2) output[i] = output[i].coerceIn(-1f, 1f)
    }

    private fun mixVoice(voice: Voice, output: FloatArray, frames: Int): Boolean {
        for (frame in 0 until frames) {
            if (voice.position >= voice.end) return true
            val index = voice.position.toInt()
            val fraction = (voice.position - index).toFloat()
            if (voice.isStereo) {
                val a = index * 2
                val samples = voice.samples
                val left = samples[a] + (samples[a + 2] - samples[a]) * fraction
                val right = samples[a + 1] + (samples[a + 3] - samples[a + 1]) * fraction
                output[frame * 2] += left * voice.left
                output[frame * 2 + 1] += right * voice.right
                voice.position += voice.speed
                continue
            }
            val current = voice.samples[index].toFloat()
            val value = current + (voice.samples[index + 1] - current) * fraction
            output[frame * 2] += value * voice.left
            output[frame * 2 + 1] += value * voice.right
            voice.position += voice.speed
        }
        return false
    }

    private fun compress(output: FloatArray, frames: Int) {
        val level = volume
        for (frame in 0 until frames) {
            val left = output[frame * 2] * level
            val right = output[frame * 2 + 1] * level
            val peak = max(abs(left), abs(right))
            envelope += (peak - envelope) * if (peak > envelope) attack else release
            val gain = Makeup * PhoneBoost * if (envelope > Threshold) {
                (envelope / Threshold).pow(-5f / 6f)
            } else {
                1f
            }
            output[frame * 2] = softLimit(left * gain)
            output[frame * 2 + 1] = softLimit(right * gain)
        }
    }

    private fun softLimit(value: Float): Float {
        val size = abs(value)
        if (size <= LimitKnee) return value
        val room = 1f - LimitKnee
        return sign(value) * (LimitKnee + room * tanh((size - LimitKnee) / room))
    }

    private fun mixLoop(output: FloatArray, frames: Int) {
        val requested = loop
        if (currentLoop !== requested && (currentLoop == null || loopGain == 0f)) {
            currentLoop = requested
            loopPosition = 0.0
            loopGain = 0f
        }
        val active = currentLoop ?: return
        val switching = active !== requested
        val target = if (switching || !loopPlaying) 0f else loopVolume
        if (target == 0f && loopGain == 0f) return
        val fadeStep = rateScale * when {
            switching -> SwitchStep
            target > loopGain -> FadeInStep
            loopPlaying -> SwitchStep
            else -> FadeOutStep
        }
        for (frame in 0 until frames) {
            loopGain = if (loopGain < target) {
                min(target, loopGain + fadeStep)
            } else {
                max(target, loopGain - fadeStep)
            }
            val index = loopPosition.toInt()
            val next = if (index + 1 < active.frameCount) index + 1 else 0
            val fraction = (loopPosition - index).toFloat()
            val a = (active.startFrame + index) * 2
            val b = (active.startFrame + next) * 2
            val scale = loopGain * 2f / Short.MAX_VALUE
            val samples = active.samples
            output[frame * 2] += (samples[a] + (samples[b] - samples[a]) * fraction) * scale
            output[frame * 2 + 1] +=
                (samples[a + 1] + (samples[b + 1] - samples[a + 1]) * fraction) * scale
            loopPosition += step
            if (loopPosition >= active.frameCount) loopPosition -= active.frameCount
        }
    }

    private companion object {
        const val MaxVoices = 64
        const val MaxPending = 32
        const val VariationCount = 3
        const val Threshold = 0.398f
        const val PhoneBoost = 2f
        const val LimitKnee = 0.7f
        const val Makeup = 1.5f
        const val FadeInStep = 0.000065f
        const val SwitchStep = 0.0002f
        const val FadeOutStep = 0.000025f
    }
}
