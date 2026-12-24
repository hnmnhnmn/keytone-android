package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.model.DeskPart
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.Material
import com.mapdev.keytone.core.model.MountPart
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.pow
import kotlin.math.sqrt
import kotlin.math.tan

class Mode(
    val frequency: Double,
    val loss: Double,
    private val press: DoubleArray,
    private val release: DoubleArray,
    val left: Double,
    val right: Double,
) {
    fun pressAt(shapes: DoubleArray): Double = dot(press, shapes)

    fun releaseAt(shapes: DoubleArray): Double = dot(release, shapes)

    private fun dot(a: DoubleArray, b: DoubleArray): Double {
        var sum = 0.0
        for (i in a.indices) sum += a[i] * b[i]
        return sum
    }
}

class BoardModes(private val build: KeyboardBuild) {
    private class Panel(
        val offset: Int,
        val mass: Double,
        val speed: Double,
        val loss: Double,
    )

    private val foam = level(build.foam)
    private val plateFoam = level(build.plateFoam)
    private val area = build.layout.length * build.layout.depth
    private val size = ShapeCount * 3 + AirCount
    private val stiffness = Array(size) { DoubleArray(size) }
    private val losses = Array(size) { DoubleArray(size) }

    private val plate = panel(
        index = 0,
        material = build.plate.material,
        thickness = build.plateThickness / 10_000.0,
        load = SwitchLoad,
        stiffening = if (build.flexCuts) 0.72 else 1.0,
        loss = if (build.flexCuts) 0.05 else 0.02,
    )
    private val circuitBoard = panel(
        index = 1,
        material = Material.Fr4,
        thickness = build.pcbThickness / 10_000.0,
        load = PartsLoad + TapeLoad * build.tape,
        stiffening = if (build.flexCuts) 0.85 else 1.0,
        loss = 0.02 + 0.01 * build.tape,
    )
    private val case = panel(
        index = 2,
        material = build.case.material,
        thickness = build.caseWall / 1_000.0,
        load = build.weight.material?.let { it.density * WeightThickness * WeightShare } ?: 0.0,
        stiffening = WallStiffening,
        loss = if (build.weight.material == null) 0.012 else 0.022,
    )

    val modes: List<Mode>

    init {
        listOf(plate, circuitBoard, case).forEach(::addPanel)
        joinParts()
        addAir()
        addMount()
        addFeet()
        modes = solve()
    }

    fun shapesAt(x: Double, y: Double): DoubleArray = DoubleArray(ShapeCount) { index ->
        val column = index / Rows
        val row = index % Rows
        edge(column) * cos(column * PI * x) * edge(row) * cos(row * PI * y)
    }

    private fun edge(order: Int) = if (order == 0) 1.0 else sqrt(2.0)

    private fun panel(
        index: Int,
        material: Material,
        thickness: Double,
        load: Double,
        stiffening: Double,
        loss: Double,
    ): Panel {
        val own = material.density * thickness
        val speed = sqrt(material.stiffness / (12 * material.density * (1 - Poisson * Poisson)))
        return Panel(
            offset = index * ShapeCount,
            mass = own + load,
            speed = speed * thickness * sqrt(own / (own + load)) * stiffening,
            loss = material.loss + loss,
        )
    }

    private fun addPanel(panel: Panel) {
        for (index in 1 until ShapeCount) {
            val shape = (index / Rows / build.layout.length).pow(2) +
                (index % Rows / build.layout.depth).pow(2)
            val frequency = PI / 2 * panel.speed * shape
            val square = (2 * PI * frequency).pow(2)
            val row = panel.offset + index
            stiffness[row][row] += square
            losses[row][row] += square * (panel.loss + HighLoss * frequency / 1_000)
        }
    }

    private fun joinParts() {
        for (index in 0 until ShapeCount) {
            addSpring(facing(plate, circuitBoard, index, SwitchStiffness), 0.05)
            addSpring(facing(plate, circuitBoard, index, PlateFoamStiffness * plateFoam), 0.9)
            addSpring(facing(circuitBoard, case, index, FoamStiffness * foam), 0.8)
        }
    }

    private fun addAir() {
        val height = CavityHeight + build.layout.depth * tan(build.angle * PI / 180) / 2
        val open = 1 - 0.75 * foam
        val spring = AirStiffness / height * open
        val seal = 0.35 + 0.20 * build.tape
        addSpring(facing(circuitBoard, case, 0, spring * seal), 0.10 + 0.5 * foam)
        for (order in 1..AirCount) {
            val motion = facing(circuitBoard, case, order * Rows, spring)
            motion[ShapeCount * 3 + order - 1] = -PI * order * SpeedOfSound / build.layout.length
            addSpring(motion, 0.05 + 0.5 * foam)
        }
    }

    private fun addMount() {
        when (build.mount) {
            MountPart.Tray -> addMountPoints(circuitBoard, trayPoints, 1.5e6, 0.015)
            MountPart.Top -> addMountPoints(plate, edgePoints(4), 1.2e6, 0.03)
            MountPart.Gasket -> addMountPoints(plate, edgePoints(5), 4e4, 0.45)
            MountPart.Sandwich -> addMountPoints(plate, edgePoints(5), 2.5e6, 0.02)
            MountPart.ORing -> addMountPoints(plate, edgePoints(6), 7e4, 0.35)
            MountPart.LeafSpring -> addMountPoints(plate, edgePoints(4), 1.5e5, 0.10)
        }
    }

    private fun edgePoints(count: Int): List<Pair<Double, Double>> = List(count) {
        0.04 + 0.92 * it / (count - 1)
    }.flatMap { listOf(it to 0.02, it to 0.98) }

    private fun addMountPoints(
        panel: Panel,
        points: List<Pair<Double, Double>>,
        spring: Double,
        loss: Double,
    ) = points.forEach { (x, y) ->
        val shapes = shapesAt(x, y)
        val motion = DoubleArray(size)
        for (index in 0 until ShapeCount) {
            motion[panel.offset + index] = shapes[index] * sqrt(spring / (panel.mass * area))
            motion[case.offset + index] = -shapes[index] * sqrt(spring / (case.mass * area))
        }
        addSpring(motion, loss)
    }

    private fun addFeet() {
        val (spring, loss) = when (build.desk) {
            DeskPart.Mat -> 3e4 to 0.5
            DeskPart.Wood -> 2e5 to 0.12
            DeskPart.Glass -> 8e5 to 0.05
        }
        feet.forEach { (x, y) ->
            val shapes = shapesAt(x, y)
            val motion = DoubleArray(size)
            for (index in 0 until ShapeCount) {
                motion[case.offset + index] = shapes[index] * sqrt(spring / (case.mass * area))
            }
            addSpring(motion, loss)
        }
    }

    private fun facing(top: Panel, bottom: Panel, index: Int, spring: Double): DoubleArray {
        val motion = DoubleArray(size)
        motion[top.offset + index] = sqrt(spring / top.mass)
        motion[bottom.offset + index] = -sqrt(spring / bottom.mass)
        return motion
    }

    private fun addSpring(motion: DoubleArray, loss: Double) {
        val used = motion.indices.filter { motion[it] != 0.0 }
        for (row in used) {
            for (column in used) {
                val value = motion[row] * motion[column]
                stiffness[row][column] += value
                losses[row][column] += value * loss
            }
        }
    }

    private fun solve(): List<Mode> {
        val eigen = SymmetricEigen(stiffness)
        val leftEar = shapesAt(0.22, 0.4)
        val rightEar = shapesAt(0.64, 0.4)
        return eigen.values.indices.mapNotNull { index ->
            val square = max(eigen.values[index], 0.0)
            val frequency = sqrt(square) / (2 * PI)
            if (frequency !in LowestHz..HighestHz) return@mapNotNull null
            val vector = eigen.vectors[index]
            var lost = 0.0
            for (row in vector.indices) {
                var sum = 0.0
                for (column in vector.indices) sum += losses[row][column] * vector[column]
                lost += vector[row] * sum
            }
            val radiation = sqrt(frequency / (frequency + RadiationHz))
            Mode(
                frequency = frequency,
                loss = lost / square + AirLoss,
                press = drive(vector, plateShare = 0.7),
                release = drive(vector, plateShare = 1.0),
                left = radiation * heard(vector, leftEar),
                right = radiation * heard(vector, rightEar),
            )
        }
    }

    private fun drive(vector: DoubleArray, plateShare: Double) = DoubleArray(ShapeCount) {
        plateShare * vector[plate.offset + it] / sqrt(plate.mass * area) +
            (1 - plateShare) * vector[circuitBoard.offset + it] / sqrt(circuitBoard.mass * area)
    }

    private fun heard(vector: DoubleArray, ear: DoubleArray): Double {
        var sum = 0.0
        for (index in 0 until ShapeCount) {
            sum += ear[index] * (
                PlateHeard * vector[plate.offset + index] / sqrt(plate.mass * area) +
                    BoardHeard * vector[circuitBoard.offset + index] /
                    sqrt(circuitBoard.mass * area) +
                    CaseHeard * vector[case.offset + index] / sqrt(case.mass * area)
                )
        }
        for (order in 1..AirCount) {
            sum += AirHeard * (1 - foam) * ear[order * Rows] *
                vector[ShapeCount * 3 + order - 1]
        }
        return sum
    }

    private fun level(value: Int): Double = value / KeyboardBuild.MaxLevel.toDouble()

    private companion object {
        const val Columns = 7
        const val Rows = 3
        const val ShapeCount = Columns * Rows
        const val AirCount = 4
        const val Poisson = 0.33
        const val SpeedOfSound = 343.0
        const val AirStiffness = 1.42e5
        const val AirLoss = 0.008
        const val HighLoss = 0.012
        const val SwitchLoad = 5.0
        const val PartsLoad = 1.0
        const val TapeLoad = 0.5
        const val WeightThickness = 0.004
        const val WeightShare = 0.35
        const val WallStiffening = 1.8
        const val CavityHeight = 0.008
        const val SwitchStiffness = 6e7
        const val PlateFoamStiffness = 3e7
        const val FoamStiffness = 1.5e7
        const val PlateHeard = 1.0
        const val BoardHeard = 0.15
        const val CaseHeard = 0.9
        const val AirHeard = 0.35
        const val RadiationHz = 400.0
        const val LowestHz = 60.0
        const val HighestHz = 7_000.0
        val trayPoints = listOf(
            0.08 to 0.25, 0.92 to 0.25, 0.35 to 0.5, 0.65 to 0.5, 0.2 to 0.85, 0.8 to 0.85,
        )
        val feet = listOf(0.06 to 0.06, 0.94 to 0.06, 0.06 to 0.94, 0.94 to 0.94)
    }
}
