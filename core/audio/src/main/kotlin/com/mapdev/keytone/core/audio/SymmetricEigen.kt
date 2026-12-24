package com.mapdev.keytone.core.audio

import kotlin.math.abs
import kotlin.math.sqrt

class SymmetricEigen(matrix: Array<DoubleArray>) {
    val values: DoubleArray
    val vectors: Array<DoubleArray>

    init {
        val size = matrix.size
        val a = Array(size) { matrix[it].copyOf() }
        val v = Array(size) { row -> DoubleArray(size).also { it[row] = 1.0 } }
        val scale = a.indices.maxOf { abs(a[it][it]) }
        for (sweep in 0 until MaxSweeps) {
            var largest = 0.0
            for (p in 0 until size - 1) {
                for (q in p + 1 until size) {
                    val off = abs(a[p][q])
                    if (off <= scale * Precision) continue
                    largest = maxOf(largest, off)
                    rotate(a, v, p, q)
                }
            }
            if (largest == 0.0) break
        }
        values = DoubleArray(size) { a[it][it] }
        vectors = v
    }

    private fun rotate(a: Array<DoubleArray>, v: Array<DoubleArray>, p: Int, q: Int) {
        val rowP = a[p]
        val rowQ = a[q]
        val theta = (rowQ[q] - rowP[p]) / (2 * rowP[q])
        val side = if (theta < 0) -1.0 else 1.0
        val t = side / (abs(theta) + sqrt(theta * theta + 1))
        val c = 1 / sqrt(t * t + 1)
        val s = t * c
        val shift = t * rowP[q]
        val pp = rowP[p] - shift
        val qq = rowQ[q] + shift
        for (k in a.indices) {
            val x = rowP[k]
            val y = rowQ[k]
            rowP[k] = c * x - s * y
            rowQ[k] = s * x + c * y
        }
        rowP[p] = pp
        rowQ[q] = qq
        rowP[q] = 0.0
        rowQ[p] = 0.0
        for (k in a.indices) {
            a[k][p] = rowP[k]
            a[k][q] = rowQ[k]
        }
        val first = v[p]
        val second = v[q]
        for (k in first.indices) {
            val x = first[k]
            val y = second[k]
            first[k] = c * x - s * y
            second[k] = s * x + c * y
        }
    }

    private companion object {
        const val MaxSweeps = 12
        const val Precision = 1e-9
    }
}
