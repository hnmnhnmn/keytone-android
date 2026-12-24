package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.Material
import com.mapdev.keytone.core.model.MountPart
import com.mapdev.keytone.core.model.PlatePart
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.pow
import kotlin.math.sin
import kotlin.math.sqrt

class Resonance(
    val frequency: Double,
    val loss: Double,
    val gain: Double,
    val column: Int = 0,
    val row: Int = 0,
) {
    fun gainAt(x: Double, y: Double): Double {
        if (column == 0) return gain
        return gain * abs(sin(column * PI * x) * sin(row * PI * y))
    }
}

class BuildAcoustics(build: KeyboardBuild) {
    private val foam = build.foam / KeyboardBuild.MaxLevel.toDouble()
    private val cap = build.keycap
    private val capMass = cap.material.density * cap.wall * CapSide * (CapSide + 4 * cap.height)
    private val movingMass = StemMass + capMass

    val contactCutoff: Double = run {
        val contact = 1 / (
            1 / Material.Pom.stiffness +
                1 / cap.material.stiffness +
                1 / build.plate.material.stiffness
            )
        val reference = 1 / (1 / Material.Pom.stiffness + 1 / Material.Pbt.stiffness)
        val hardness = (contact / reference).pow(HardnessPower)
        val weight = (movingMass / ReferenceMass).pow(-HardnessPower)
        (ReferenceCutoff * hardness * weight * (1 - 0.2 * foam)).coerceIn(1_200.0, 12_000.0)
    }

    val resonances: List<Resonance> = plate(build.plate, build.mount) +
        case(build) + cavity(build) + keycap()

    val directGain: Double = DirectLevel * (1 - 0.25 * foam)

    val tailSeconds: Double = 0.040 - 0.030 * foam

    private fun plate(plate: PlatePart, mount: MountPart): List<Resonance> {
        val material = plate.material
        val ownMass = material.density * PlateThickness
        val loading = sqrt(ownMass / (ownMass + SwitchLoad))
        return panel(
            material = material,
            thickness = PlateThickness,
            loading = loading,
            loss = material.loss + BaseLoss + mount.loss + 0.10 * foam,
            strength = 1.3 * (ReferenceLoad / (ownMass + SwitchLoad)).pow(0.5) * (1 - 0.45 * foam),
        )
    }

    private fun case(build: KeyboardBuild): List<Resonance> {
        val material = build.case.material
        val mass = material.density * build.case.thickness
        return panel(
            material = material,
            thickness = build.case.thickness,
            loading = 1.0,
            loss = material.loss + BaseLoss + 0.04 * foam,
            strength = 1.5 * build.mount.coupling *
                (ReferenceLoad / mass).pow(0.5) * (1 - 0.3 * foam),
        )
    }

    private fun cavity(build: KeyboardBuild): List<Resonance> {
        val open = (1 - foam).pow(1.5)
        val hardness = (build.case.material.stiffness / Material.Aluminium.stiffness)
            .pow(0.15).coerceAtMost(1.1)
        return (1..3).map {
            Resonance(
                frequency = it * SpeedOfSound / (2 * CaseLength),
                loss = 0.05 + 0.25 * foam,
                gain = 0.9 * open * hardness / it,
            )
        }
    }

    private fun keycap(): List<Resonance> {
        val material = cap.material
        val span = CapSide + cap.height
        val bending = plateSpeed(material) * cap.wall * PI / 2 * 2 / (span * span)
        return listOf(
            Resonance(
                frequency = bending.coerceIn(900.0, 9_000.0),
                loss = material.loss + 0.12,
                gain = 0.7,
            ),
            Resonance(
                frequency = SpeedOfSound / (4 * (cap.height + CapSide / 2)),
                loss = 0.18,
                gain = 0.4 * cap.height / 0.0094,
            ),
        )
    }

    private fun panel(
        material: Material,
        thickness: Double,
        loading: Double,
        loss: Double,
        strength: Double,
    ): List<Resonance> = (1..6).flatMap { column ->
        (1..3).mapNotNull { row ->
            val shape = (column / CaseLength).pow(2) + (row / CaseWidth).pow(2)
            val frequency = PI / 2 * plateSpeed(material) * thickness * shape * loading
            if (frequency !in LowestHz..HighestHz) return@mapNotNull null
            val radiation = sqrt(frequency / (frequency + RadiationHz))
            Resonance(
                frequency = frequency,
                loss = loss,
                gain = strength * radiation / (column * row),
                column = column,
                row = row,
            )
        }
    }

    private fun plateSpeed(material: Material): Double =
        sqrt(material.stiffness / (12 * material.density * (1 - Poisson * Poisson)))

    private companion object {
        const val CaseLength = 0.32
        const val CaseWidth = 0.12
        const val PlateThickness = 0.0015
        const val SwitchLoad = 6.0
        const val ReferenceLoad = 9.0
        const val BaseLoss = 0.022
        const val Poisson = 0.33
        const val SpeedOfSound = 343.0
        const val CapSide = 0.018
        const val StemMass = 0.0009
        const val ReferenceMass = 0.0029
        const val ReferenceCutoff = 3_800.0
        const val HardnessPower = 0.6
        const val DirectLevel = 0.35
        const val RadiationHz = 120.0
        const val LowestHz = 90.0
        const val HighestHz = 7_000.0
    }
}
