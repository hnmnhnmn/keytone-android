package com.mapdev.keytone.core.audio

import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.pow
import kotlin.math.sin
import kotlin.math.sqrt

class Biquad private constructor(
    b0: Double,
    b1: Double,
    b2: Double,
    a0: Double,
    a1: Double,
    a2: Double,
) {
    private val b0 = b0 / a0
    private val b1 = b1 / a0
    private val b2 = b2 / a0
    private val a1 = a1 / a0
    private val a2 = a2 / a0
    private var s1 = 0.0
    private var s2 = 0.0

    fun reset() {
        s1 = 0.0
        s2 = 0.0
    }

    fun process(input: Double): Double {
        val output = b0 * input + s1
        s1 = b1 * input - a1 * output + s2
        s2 = b2 * input - a2 * output
        return output
    }

    companion object {
        fun lowPass(frequency: Double): Biquad {
            val w = 2 * PI * frequency / SampleRate
            val alpha = sin(w) / sqrt(2.0)
            val b = (1 - cos(w)) / 2
            return Biquad(b, 2 * b, b, 1 + alpha, -2 * cos(w), 1 - alpha)
        }

        fun bandPass(frequency: Double, q: Double): Biquad {
            val w = 2 * PI * frequency / SampleRate
            val alpha = sin(w) / (2 * q)
            return Biquad(alpha, 0.0, -alpha, 1 + alpha, -2 * cos(w), 1 - alpha)
        }

        fun peak(frequency: Double, q: Double, decibels: Double): Biquad {
            val a = 10.0.pow(decibels / 40)
            val w = 2 * PI * frequency / SampleRate
            val alpha = sin(w) / (2 * q)
            return Biquad(
                1 + alpha * a, -2 * cos(w), 1 - alpha * a,
                1 + alpha / a, -2 * cos(w), 1 - alpha / a,
            )
        }

        fun lowShelf(frequency: Double, decibels: Double): Biquad = shelf(frequency, decibels, 1)

        fun highShelf(frequency: Double, decibels: Double): Biquad = shelf(frequency, decibels, -1)

        private fun shelf(frequency: Double, decibels: Double, side: Int): Biquad {
            val a = 10.0.pow(decibels / 40)
            val w = 2 * PI * frequency / SampleRate
            val c = side * cos(w)
            val root = 2 * sqrt(a) * sin(w) / sqrt(2.0)
            return Biquad(
                a * ((a + 1) - (a - 1) * c + root),
                side * 2 * a * ((a - 1) - (a + 1) * c),
                a * ((a + 1) - (a - 1) * c - root),
                (a + 1) + (a - 1) * c + root,
                side * -2 * ((a - 1) + (a + 1) * c),
                (a + 1) + (a - 1) * c - root,
            )
        }
    }
}
