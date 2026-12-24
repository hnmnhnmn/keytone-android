package com.mapdev.keytone.core.audio

import kotlin.math.pow

class RoomSound(private val level: Double) {
    private val decaySeconds = 0.08 + 0.35 * level

    fun addTo(left: DoubleArray, right: DoubleArray) {
        if (level <= 0) return
        val dull = Biquad.lowPass(WallHz)
        val source = DoubleArray(left.size) { dull.process((left[it] + right[it]) / 2) }
        addReflections(source, left, leftDelays)
        addReflections(source, right, rightDelays)
        addTail(source, left, right)
    }

    private fun addReflections(source: DoubleArray, output: DoubleArray, delays: List<Double>) {
        delays.forEachIndexed { index, seconds ->
            val delay = (seconds * SampleRate).toInt()
            val gain = EarlyLevel * level * EarlyFade.pow(index)
            for (i in delay until output.size) output[i] += source[i - delay] * gain
        }
    }

    private fun addTail(source: DoubleArray, left: DoubleArray, right: DoubleArray) {
        val lines = tailDelays.map { DoubleArray((it * SampleRate).toInt()) }
        val keep = tailDelays.map { 10.0.pow(-3 * it / decaySeconds) }
        val memory = DoubleArray(lines.size)
        val out = DoubleArray(lines.size)
        val gain = TailLevel * level
        for (i in source.indices) {
            var sum = 0.0
            for (line in lines.indices) {
                val value = lines[line][i % lines[line].size]
                memory[line] += (value - memory[line]) * Brightness
                out[line] = memory[line] * keep[line]
                sum += out[line]
            }
            for (line in lines.indices) {
                lines[line][i % lines[line].size] = source[i] + out[line] - sum / 2
            }
            left[i] += (out[0] + out[1] - out[2] * 0.5) * gain
            right[i] += (out[2] + out[3] - out[1] * 0.5) * gain
        }
    }

    private companion object {
        const val WallHz = 5_500.0
        const val EarlyLevel = 0.42
        const val EarlyFade = 0.75
        const val TailLevel = 0.40
        const val Brightness = 0.6
        val leftDelays = listOf(0.0041, 0.0079, 0.0127, 0.0189)
        val rightDelays = listOf(0.0047, 0.0088, 0.0139, 0.0203)
        val tailDelays = listOf(0.0231, 0.0287, 0.0335, 0.0391)
    }
}
