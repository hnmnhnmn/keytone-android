package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.model.KeyboardBuild
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.exp
import kotlin.math.ln
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.roundToInt
import kotlin.math.sqrt

class SoundCharacter(
    val centerHz: Double,
    val decayMs: Double,
    val loudness: Double,
) {
    val brightness: Float
        get() = (ln(centerHz / DarkHz) / ln(BrightHz / DarkHz)).toFloat().coerceIn(0f, 1f)

    private companion object {
        const val DarkHz = 900.0
        const val BrightHz = 2_800.0
    }
}

class RenderedBuild(val samples: ShortArray, val character: SoundCharacter)

object BuildSound {
    private const val SliceFrames = SampleRate / 10
    private const val SliceCount = 16
    private const val FirstRelease = 8
    private const val FirstWide = 12
    private const val FirstSpace = 14
    private const val FadeFrames = SampleRate / 100
    private const val ScratchDelay = 0.006
    private const val ScratchHz = 2_600.0
    private const val ImpactSeconds = 0.003
    private const val ImpactLevel = 0.5
    private const val BandCount = 24
    private const val QuietShare = 0.05
    private const val TargetPeak = 0.85
    private const val MaxGain = 12.0

    fun render(source: ShortArray, build: KeyboardBuild): RenderedBuild {
        val acoustics = BuildAcoustics(build)
        val slices = List(SliceCount) { slice(source, it, build, acoustics) }
        val peak = slices.maxOf { slice -> slice.maxOf { abs(it) } }
        val gain = min(TargetPeak * (1 - 0.35 * build.foam / KeyboardBuild.MaxLevel) / max(peak, 1e-9), MaxGain)
        val samples = ShortArray(SliceFrames * SliceCount + 1)
        slices.forEachIndexed { index, slice ->
            slice.forEachIndexed { frame, value ->
                samples[index * SliceFrames + frame] =
                    (value * gain * Short.MAX_VALUE).roundToInt()
                        .coerceIn(-Short.MAX_VALUE.toInt(), Short.MAX_VALUE.toInt()).toShort()
            }
        }
        return RenderedBuild(samples, measure(samples))
    }

    private fun slice(
        source: ShortArray,
        index: Int,
        build: KeyboardBuild,
        acoustics: BuildAcoustics,
    ): DoubleArray {
        val start = index * SliceFrames
        val lube = build.lube / KeyboardBuild.MaxLevel.toDouble()
        val scratch = Biquad.lowPass(ScratchHz)
        val contact = Biquad.lowPass(acoustics.contactCutoff)
        val dry = DoubleArray(SliceFrames) {
            source.getOrElse(start + it) { 0 } / Short.MAX_VALUE.toDouble()
        }
        val onset = onset(dry)
        for (i in dry.indices) {
            val soft = scratch.process(dry[i])
            val after = ((i - onset) / (ScratchDelay * SampleRate)).coerceIn(0.0, 1.0)
            val before = if (i < onset) 1.0 else 0.25
            val amount = lube * max(after, before) * 0.85
            val tail = exp(-max(0, i - onset) / (acoustics.tailSeconds * SampleRate))
            dry[i] = contact.process(dry[i] * (1 - amount) + soft * amount) * tail
        }

        val isRelease = index in FirstRelease until FirstWide
        val strength = if (isRelease) 0.45 else 1.0
        val x = when {
            index >= FirstSpace -> 0.45
            index >= FirstWide -> 0.88
            else -> 0.14 + 0.72 * (index % FirstRelease) / (FirstRelease - 1)
        }
        val y = if (index >= FirstSpace) 0.9 else 0.3 + 0.15 * (index % 3)
        val impact = DoubleArray(SliceFrames) {
            dry[it] * exp(-max(0, it - onset) / (ImpactSeconds * SampleRate))
        }
        val output = DoubleArray(SliceFrames) { dry[it] * acoustics.directGain }
        acoustics.resonances.forEach { resonance ->
            val gain = resonance.gainAt(x, y) * strength
            if (gain < 0.01) return@forEach
            val filter = Biquad.bandPass(resonance.frequency, 1 / resonance.loss)
            val pulse = ImpactLevel * SampleRate / (PI * resonance.frequency * resonance.loss)
            for (i in output.indices) output[i] += filter.process(impact[i]) * gain * pulse
        }

        val tone = listOf(
            Biquad.lowShelf(350.0, build.low.toDouble()),
            Biquad.peak(1_100.0, 0.8, build.mid.toDouble()),
            Biquad.highShelf(3_200.0, build.high.toDouble()),
        )
        for (i in output.indices) {
            val fade = min(1.0, (SliceFrames - 1 - i) / FadeFrames.toDouble())
            output[i] = tone.fold(output[i]) { value, filter -> filter.process(value) } * fade
        }
        return output
    }

    private fun onset(samples: DoubleArray): Int {
        val limit = samples.maxOf { abs(it) } * 0.5
        return samples.indexOfFirst { abs(it) >= limit }.coerceAtLeast(0)
    }

    fun bandEnergy(samples: ShortArray): List<Pair<Double, Double>> = List(BandCount) { band ->
        val frequency = 150.0 * 2.0.pow(band / 4.0)
        val filter = Biquad.bandPass(frequency, 4.0)
        var energy = 0.0
        for (i in 0 until SliceFrames * FirstRelease) {
            energy += filter.process(samples[i] / Short.MAX_VALUE.toDouble()).pow(2)
        }
        frequency to energy
    }

    private fun measure(samples: ShortArray): SoundCharacter {
        val bands = bandEnergy(samples)
        val total = bands.sumOf { it.second }
        val center = bands.sumOf { (frequency, energy) -> ln(frequency) * energy }
        var energy = 0.0
        var decay = 0.0
        for (slice in 0 until FirstRelease) {
            val power = DoubleArray(SliceFrames) {
                (samples[slice * SliceFrames + it] / Short.MAX_VALUE.toDouble()).pow(2)
            }
            val sum = power.sum()
            energy += sum
            var left = sum
            val peak = power.indices.maxBy { power[it] }
            val end = power.indices.first { left -= power[it]; left <= sum * QuietShare }
            decay += max(0, end - peak) * 1_000.0 / SampleRate / FirstRelease
        }
        return SoundCharacter(
            centerHz = if (total > 0) exp(center / total) else 0.0,
            decayMs = decay,
            loudness = sqrt(energy / (SliceFrames * FirstRelease)),
        )
    }
}
