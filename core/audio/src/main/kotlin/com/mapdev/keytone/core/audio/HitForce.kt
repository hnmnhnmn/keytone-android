package com.mapdev.keytone.core.audio

import kotlin.math.PI
import kotlin.math.ceil
import kotlin.math.max
import kotlin.math.pow
import kotlin.math.sin

class HitForce(contactSeconds: Double, bounce: Double, bounceSeconds: Double) {
    private val main = pulse(contactSeconds)
    private val second = pulse(contactSeconds * SofterContact)
    private val bounceDelay = (bounceSeconds * SampleRate).toInt().coerceAtLeast(1)
    private val bounceLevel = bounce

    val frames = max(main.size, bounceDelay + second.size)

    fun applyTo(input: DoubleArray): DoubleArray {
        val output = DoubleArray(input.size)
        for (i in input.indices) {
            val value = input[i]
            if (value == 0.0) continue
            for (k in 0 until minOf(main.size, input.size - i)) output[i + k] += value * main[k]
            val start = i + bounceDelay
            for (k in 0 until minOf(second.size, input.size - start)) {
                output[start + k] += value * second[k] * bounceLevel
            }
        }
        return output
    }

    fun addTo(output: DoubleArray, start: Int, area: Double) {
        for (k in 0 until minOf(main.size, output.size - start)) output[start + k] += area * main[k]
        val again = start + bounceDelay
        for (k in 0 until minOf(second.size, output.size - again)) {
            output[again + k] += area * bounceLevel * second[k]
        }
    }

    private fun pulse(seconds: Double): DoubleArray {
        val length = max(seconds * SampleRate, 1.0)
        val output = DoubleArray(ceil(length).toInt())
        for (step in 0 until output.size * Oversampling) {
            val at = (step + 0.5) / Oversampling
            if (at < length) output[step / Oversampling] += sin(PI * at / length).pow(HertzPower)
        }
        val area = output.sum()
        for (i in output.indices) output[i] /= area
        return output
    }

    private companion object {
        const val HertzPower = 1.5
        const val Oversampling = 8
        const val SofterContact = 1.25
    }
}
