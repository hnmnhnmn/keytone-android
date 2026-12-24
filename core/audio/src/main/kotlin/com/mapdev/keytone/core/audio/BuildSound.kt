package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.model.KeyboardBuild
import java.util.stream.IntStream
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.exp
import kotlin.math.ln
import kotlin.math.log10
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.roundToInt
import kotlin.math.sqrt
import kotlin.math.tanh

class SoundCharacter(
    val centerHz: Double,
    val decayMs: Double,
    val loudness: Double,
    val spectrum: List<Float>,
) {
    val brightness: Float
        get() = (ln(centerHz / DarkHz) / ln(BrightHz / DarkHz)).toFloat().coerceIn(0f, 1f)

    private companion object {
        const val DarkHz = 900.0
        const val BrightHz = 2_800.0
    }
}

class RenderedBuild(val samples: ShortArray, val character: SoundCharacter) {
    val bank = BankSamples(samples, layout = BankLayout.Built)
}

object BuildSound {
    val ToneHz = listOf(250, 500, 1_100, 2_300, 4_000)
    private const val SourceFrames = SampleRate / 10
    private const val SourcePresses = 8
    private const val FadeFrames = SampleRate / 40
    private const val ScratchDelay = 0.006
    private const val ScratchHz = 2_600.0
    private const val ImpactSeconds = 0.003
    private const val ImpactLevel = 1.1
    private const val BandCount = 24
    private const val QuietShare = 0.001
    private const val TargetPeak = 0.85
    private const val Drive = 0.95
    private const val SpectrumRangeDb = 36.0
    private const val WireHz = 3_700.0
    private const val BoardLevel = 0.18
    private const val PushLevel = 0.8
    private const val SilentShare = 1e-5
    private const val CheckFrames = 64
    private val rattleDelays = listOf(0.0045 to 1.0, 0.0092 to 0.7, 0.0151 to 0.45, 0.0218 to 0.25)
    private val efforts = listOf(0.78, 1.0, 1.26)
    private const val MaxGain = 24.0

    private class Slice(
        val source: Int,
        val x: Double,
        val y: Double,
        val hit: BuildAcoustics.Hit,
        val isRelease: Boolean = false,
        val isWide: Boolean = false,
    )

    private class StereoSlice(val left: DoubleArray, val right: DoubleArray) {
        val peak = max(left.maxOf { abs(it) }, right.maxOf { abs(it) })
    }

    fun render(source: ShortArray, build: KeyboardBuild): RenderedBuild {
        val acoustics = BuildAcoustics(build)
        val slices = slices(acoustics)
        val rendered = arrayOfNulls<StereoSlice>(slices.size)
        IntStream.range(0, slices.size).parallel().forEach {
            rendered[it] = render(source, slices[it], build, acoustics)
        }
        val sounds = rendered.requireNoNulls()
        val foam = build.foam / KeyboardBuild.MaxLevel.toDouble()
        val loudness = TargetPeak * (1 - 0.35 * foam) * (0.7 + 0.03 * build.force)
        val typicalPeak = sounds.map { it.peak }.sorted()[sounds.size / 2]
        val gain = min(Drive * loudness / max(typicalPeak, 1e-9), MaxGain)
        val frames = BankLayout.Built.sliceFrames
        val samples = ShortArray((frames * slices.size + 1) * 2)
        sounds.forEachIndexed { index, sound ->
            for (frame in 0 until frames) {
                val at = (index * frames + frame) * 2
                samples[at] = limit(sound.left[frame] * gain)
                samples[at + 1] = limit(sound.right[frame] * gain)
            }
        }
        return RenderedBuild(samples, measure(samples))
    }

    private fun limit(value: Double): Short =
        (TargetPeak * tanh(value / TargetPeak) * Short.MAX_VALUE).roundToInt().toShort()

    private fun slices(acoustics: BuildAcoustics): List<Slice> {
        val hits = efforts.map(acoustics::press)
        val release = acoustics.release()
        val layout = BankLayout.Built
        return buildList {
            for (column in 0 until layout.columns) {
                val x = 0.06 + 0.88 * column / (layout.columns - 1)
                hits.forEachIndexed { index, hit ->
                    add(
                        Slice(
                            source = (column + index * 3) % SourcePresses,
                            x = x,
                            y = 0.36 + 0.03 * index,
                            hit = hit,
                        ),
                    )
                }
            }
            for (column in 0 until layout.columns) {
                val x = 0.06 + 0.88 * column / (layout.columns - 1)
                add(Slice(SourcePresses + column % 4, x, 0.5, release, isRelease = true))
            }
            for (x in listOf(0.08, 0.90)) {
                add(Slice(12, x, 0.55, hits[1], isWide = true))
                add(Slice(13, x, 0.60, hits[2], isWide = true))
            }
            hits.forEachIndexed { index, hit ->
                add(Slice(14 + index % 2, 0.42 + 0.03 * index, 0.9, hit, isWide = true))
            }
        }
    }

    private fun render(
        source: ShortArray,
        slice: Slice,
        build: KeyboardBuild,
        acoustics: BuildAcoustics,
    ): StereoSlice {
        val frames = BankLayout.Built.sliceFrames
        val hit = slice.hit
        val clean = DoubleArray(SourceFrames) {
            source.getOrElse(slice.source * SourceFrames + it) { 0 } / Short.MAX_VALUE.toDouble()
        }
        val onset = onset(clean)
        val dry = hit.force.applyTo(lubricate(clean, onset, build, acoustics))
        val impact = DoubleArray(SourceFrames) {
            dry[it] * exp(-max(0, it - onset) / (ImpactSeconds * SampleRate))
        }
        hit.force.addTo(impact, onset, PushLevel * clean.maxOf { abs(it) })
        if (slice.isWide) addRattle(impact, onset, acoustics.stabilizerRattle)
        val inputEnd = impact.indexOfLast { abs(it) > SilentShare } + 1

        val left = DoubleArray(frames)
        val right = DoubleArray(frames)
        for (i in dry.indices) {
            left[i] = dry[i] * acoustics.directGain * hit.effort
            right[i] = left[i]
        }
        acoustics.resonances.forEach {
            val gain = it.gain * hit.strength
            ring(impact, inputEnd, it.frequency, it.loss, gain, gain, left, right)
        }
        val shapes = acoustics.board.shapesAt(slice.x, slice.y)
        acoustics.board.modes.forEach {
            val drive = if (slice.isRelease) it.releaseAt(shapes) else it.pressAt(shapes)
            val gain = BoardLevel * hit.strength * drive
            ring(
                impact, inputEnd, it.frequency, it.loss, gain * it.left, gain * it.right, left, right,
            )
        }
        RoomSound(build.room / KeyboardBuild.MaxLevel.toDouble()).addTo(left, right)
        finish(left, build)
        finish(right, build)
        return StereoSlice(left, right)
    }

    private fun lubricate(
        clean: DoubleArray,
        onset: Int,
        build: KeyboardBuild,
        acoustics: BuildAcoustics,
    ): DoubleArray {
        val lube = build.lube / KeyboardBuild.MaxLevel.toDouble()
        val scratch = Biquad.lowPass(ScratchHz)
        return DoubleArray(clean.size) { i ->
            val soft = scratch.process(clean[i])
            val after = ((i - onset) / (ScratchDelay * SampleRate)).coerceIn(0.0, 1.0)
            val before = if (i < onset) 1.0 else 0.25
            val amount = lube * max(after, before) * 0.85
            val tail = exp(-max(0, i - onset) / (acoustics.tailSeconds * SampleRate))
            (clean[i] * (1 - amount) + soft * amount) * tail
        }
    }

    private fun ring(
        input: DoubleArray,
        inputEnd: Int,
        frequency: Double,
        loss: Double,
        leftGain: Double,
        rightGain: Double,
        left: DoubleArray,
        right: DoubleArray,
    ) {
        val largest = max(abs(leftGain), abs(rightGain))
        if (largest < 0.002) return
        val w = 2 * PI * frequency / SampleRate
        val radius = exp(-w * loss / 2)
        val turn = 2 * radius * cos(w)
        val fall = radius * radius
        val scale = 2 * ImpactLevel
        var y1 = 0.0
        var y2 = 0.0
        var x1 = 0.0
        var loudest = 0.0
        for (i in left.indices) {
            val x = if (i < inputEnd) input[i] * scale else 0.0
            val y = x - x1 * radius * cos(w) + turn * y1 - fall * y2
            x1 = x
            y2 = y1
            y1 = y
            left[i] += y * leftGain
            right[i] += y * rightGain
            loudest = max(loudest, abs(y))
            if (i > inputEnd && i % CheckFrames == 0) {
                if (loudest * largest < SilentShare) return
                loudest = 0.0
            }
        }
    }

    private fun finish(output: DoubleArray, build: KeyboardBuild) {
        val tone = listOf(
            Biquad.lowShelf(ToneHz[0].toDouble(), build.low.toDouble()),
            Biquad.peak(ToneHz[1].toDouble(), 0.9, build.lowMid.toDouble()),
            Biquad.peak(ToneHz[2].toDouble(), 0.9, build.mid.toDouble()),
            Biquad.peak(ToneHz[3].toDouble(), 0.9, build.highMid.toDouble()),
            Biquad.highShelf(ToneHz[4].toDouble(), build.high.toDouble()),
        )
        for (i in output.indices) {
            var value = output[i]
            for (filter in tone) value = filter.process(value)
            output[i] = value * min(1.0, (output.size - 1 - i) / FadeFrames.toDouble())
        }
    }

    private fun addRattle(impact: DoubleArray, onset: Int, level: Double) {
        if (level <= 0) return
        val hit = impact.copyOf()
        val wire = Biquad.bandPass(WireHz, 6.0)
        for (i in hit.indices) hit[i] = wire.process(hit[i]) * 3
        rattleDelays.forEach { (seconds, share) ->
            val delay = (seconds * SampleRate).toInt()
            for (i in onset + delay until impact.size) impact[i] += hit[i - delay] * share * level
        }
    }

    private fun onset(samples: DoubleArray): Int {
        val limit = samples.maxOf { abs(it) } * 0.5
        return samples.indexOfFirst { abs(it) >= limit }.coerceAtLeast(0)
    }

    private fun presses(samples: ShortArray): List<DoubleArray> {
        val frames = BankLayout.Built.sliceFrames
        return List(BankLayout.Built.columns) { column ->
            val start = (column * efforts.size + 1) * frames
            DoubleArray(frames) {
                val at = (start + it) * 2
                (samples[at] + samples[at + 1]) / 2.0 / Short.MAX_VALUE
            }
        }
    }

    private fun bandEnergy(presses: List<DoubleArray>): List<Pair<Double, Double>> =
        List(BandCount) { band ->
            val frequency = 150.0 * 2.0.pow(band / 4.0)
            val filter = Biquad.bandPass(frequency, 4.0)
            frequency to presses.sumOf { press -> press.sumOf { filter.process(it).pow(2) } }
        }

    private fun spectrum(energies: List<Double>): List<Float> {
        val loudest = max(energies.max(), 1e-12)
        return energies.map {
            (1 + 10 * log10(max(it, 1e-12) / loudest) / SpectrumRangeDb).toFloat().coerceIn(0f, 1f)
        }
    }

    private fun measure(samples: ShortArray): SoundCharacter {
        val presses = presses(samples)
        val bands = bandEnergy(presses)
        val total = bands.sumOf { it.second }
        val center = bands.sumOf { (frequency, energy) -> ln(frequency) * energy }
        var energy = 0.0
        var decay = 0.0
        presses.forEach { press ->
            val power = DoubleArray(press.size) { press[it] * press[it] }
            val sum = power.sum()
            energy += sum
            var left = sum
            val peak = power.indices.maxBy { power[it] }
            val end = power.indices.first { left -= power[it]; left <= sum * QuietShare }
            decay += max(0, end - peak) * 1_000.0 / SampleRate / presses.size
        }
        return SoundCharacter(
            centerHz = if (total > 0) exp(center / total) else 0.0,
            decayMs = decay,
            loudness = sqrt(energy / (SourceFrames * presses.size)),
            spectrum = spectrum(bands.map { it.second }),
        )
    }
}
