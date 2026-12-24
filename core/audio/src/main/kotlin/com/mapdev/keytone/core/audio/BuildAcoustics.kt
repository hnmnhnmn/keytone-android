package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.model.DeskPart
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.Material
import kotlin.math.PI
import kotlin.math.pow
import kotlin.math.sqrt

class Resonance(val frequency: Double, val loss: Double, val gain: Double)

class BuildAcoustics(private val build: KeyboardBuild) {
    private val foam = level(build.foam)
    private val plateFoam = level(build.plateFoam)
    private val cap = build.capMaterial.material
    private val capHeight = build.profile.height
    private val capWall = build.capWall / 10_000.0
    private val capMass = cap.density * capWall * CapSide * (CapSide + 4 * capHeight)
    private val movingMass = StemMass + capMass

    private val speed = (0.6 + 0.08 * build.force) * (ReferenceSpring / build.spring).pow(0.35)

    val directGain: Double = DirectLevel * (1 - 0.25 * foam)

    val tailSeconds: Double = (0.040 - 0.030 * foam) * (1 - 0.4 * plateFoam)

    val board = BoardModes(build)

    val resonances: List<Resonance> = keycap() + switch() + switchSheet() + desk()

    fun press(effort: Double) = Hit(speed * effort, effort)

    fun release() = Hit(ReleaseSpeed * (build.spring / ReferenceSpring).pow(0.6), 1.0)

    inner class Hit(speed: Double, val effort: Double) {
        val strength: Double = speed.pow(1.2)

        private val pressure = 1 / (
            1 / Material.Pom.stiffness + 1 / cap.stiffness + 1 / build.plate.material.stiffness
            )
        private val metresPerSecond = speed * TypingSpeed
        private val softening = (1 + 0.25 * foam) * (1 + 0.18 * plateFoam) * (1 + 0.12 * build.tape)
        private val contactSeconds = softening * HertzTime * (
            movingMass * movingMass / (ContactRadius * pressure * pressure * metresPerSecond)
            ).pow(0.2)
        private val bounce = (0.34 - 0.12 * foam - 0.08 * plateFoam) *
            (1 - 0.3 * level(build.lube)) * if (build.switchSheet) 0.7 else 1.0
        private val springForce = build.spring * NewtonsPerGram

        val force = HitForce(
            contactSeconds = contactSeconds,
            bounce = bounce,
            bounceSeconds = 2 * bounce * metresPerSecond * movingMass / springForce,
        )
    }

    val stabilizerRattle: Double = 0.55 * (1 - level(build.stabilizers)).pow(1.3)

    val roomLevel: Double = 0.5 * level(build.room)

    private fun keycap(): List<Resonance> {
        val span = CapSide + capHeight
        val bending = (plateSpeed(cap) * capWall * PI / 2 * 2 / (span * span))
            .coerceIn(900.0, 9_000.0)
        return listOf(
            Resonance(
                frequency = bending,
                loss = cap.loss + 0.12,
                gain = 0.42 * (bending / 2_700.0).pow(0.8),
            ),
            Resonance(
                frequency = SpeedOfSound / (4 * (capHeight + CapSide / 2)),
                loss = 0.18,
                gain = 0.25 * capHeight / 0.0094,
            ),
        )
    }

    private fun switch(): List<Resonance> {
        val dry = 1 - level(build.lube)
        return listOf(
            Resonance(
                frequency = 3_100.0 * sqrt(build.spring / ReferenceSpring),
                loss = 0.008,
                gain = 0.10 * dry * dry,
            ),
            Resonance(
                frequency = if (build.film) 3_600.0 else 4_300.0,
                loss = if (build.film) 0.20 else 0.10,
                gain = if (build.film) 0.05 else 0.32,
            ),
        )
    }

    private fun switchSheet(): List<Resonance> =
        if (build.switchSheet) listOf(Resonance(1_900.0, 0.30, 0.9)) else emptyList()

    private fun desk(): List<Resonance> {
        val level = build.mount.coupling * 0.6 + 0.2
        return when (build.desk) {
            DeskPart.Mat -> emptyList()
            DeskPart.Wood -> listOf(
                Resonance(145.0, 0.14, 0.9 * level),
                Resonance(265.0, 0.12, 0.6 * level),
            )
            DeskPart.Glass -> listOf(
                Resonance(420.0, 0.05, 0.4 * level),
                Resonance(1_150.0, 0.04, 0.4 * level),
                Resonance(2_700.0, 0.04, 0.3 * level),
            )
        }
    }

    private fun plateSpeed(material: Material): Double =
        sqrt(material.stiffness / (12 * material.density * (1 - Poisson * Poisson)))

    private fun level(value: Int): Double = value / KeyboardBuild.MaxLevel.toDouble()

    private companion object {
        const val ReferenceSpring = 50.0
        const val ReleaseSpeed = 0.5
        const val TypingSpeed = 0.35
        const val NewtonsPerGram = 0.0098
        const val HertzTime = 2.87
        const val ContactRadius = 0.02
        const val Poisson = 0.33
        const val SpeedOfSound = 343.0
        const val CapSide = 0.018
        const val StemMass = 0.0009
        const val DirectLevel = 0.30
    }
}
