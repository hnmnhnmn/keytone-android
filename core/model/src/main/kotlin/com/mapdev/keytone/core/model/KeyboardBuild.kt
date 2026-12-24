package com.mapdev.keytone.core.model

import androidx.compose.runtime.Immutable
import java.util.Base64
import kotlinx.serialization.Serializable

enum class Material(
    val stiffness: Double,
    val density: Double,
    val loss: Double,
) {
    Abs(2.3e9, 1_050.0, 0.030),
    Pbt(2.7e9, 1_310.0, 0.022),
    Polycarbonate(2.4e9, 1_200.0, 0.035),
    Acrylic(3.2e9, 1_180.0, 0.040),
    Pom(2.9e9, 1_410.0, 0.028),
    Fr4(2.2e10, 1_850.0, 0.018),
    CarbonFiber(6.0e10, 1_600.0, 0.012),
    Wood(1.1e10, 700.0, 0.020),
    Aluminium(6.9e10, 2_700.0, 0.004),
    Steel(2.0e11, 7_850.0, 0.003),
    Brass(1.0e11, 8_500.0, 0.003),
    Ceramic(7.0e10, 2_400.0, 0.004),
    Copper(1.2e11, 8_960.0, 0.003),
    Titanium(1.1e11, 4_500.0, 0.003),
}

// Share codes store the position of each entry, so new entries go at the end.
enum class CasePart(val material: Material) {
    Plastic(Material.Abs),
    Polycarbonate(Material.Polycarbonate),
    Acrylic(Material.Acrylic),
    Wood(Material.Wood),
    Aluminium(Material.Aluminium),
    Brass(Material.Brass),
    Steel(Material.Steel),
    Titanium(Material.Titanium),
    CarbonFiber(Material.CarbonFiber),
}

enum class PlatePart(val material: Material) {
    Aluminium(Material.Aluminium),
    Brass(Material.Brass),
    Steel(Material.Steel),
    CarbonFiber(Material.CarbonFiber),
    Fr4(Material.Fr4),
    Polycarbonate(Material.Polycarbonate),
    Pom(Material.Pom),
    Copper(Material.Copper),
    Titanium(Material.Titanium),
}

enum class CapMaterial(val material: Material) {
    Abs(Material.Abs),
    Pbt(Material.Pbt),
    Pom(Material.Pom),
    Polycarbonate(Material.Polycarbonate),
    Ceramic(Material.Ceramic),
    Wood(Material.Wood),
    Aluminium(Material.Aluminium),
}

enum class CapProfile(val height: Double) {
    Cherry(0.0094),
    Oem(0.0119),
    Sa(0.0145),
    Xda(0.0091),
    Dsa(0.0076),
    Low(0.0055),
}

enum class MountPart(val coupling: Double, val loss: Double) {
    Tray(0.90, 0.010),
    Top(0.60, 0.018),
    Gasket(0.22, 0.060),
    Sandwich(0.75, 0.014),
    ORing(0.30, 0.050),
    LeafSpring(0.40, 0.030),
}

enum class WeightPart(val material: Material?) {
    None(null),
    Steel(Material.Steel),
    Brass(Material.Brass),
    Copper(Material.Copper),
}

enum class BoardLayout(val length: Double, val depth: Double, val label: String) {
    Size60(0.30, 0.11, "60%"),
    Size65(0.32, 0.12, "65%"),
    Size75(0.33, 0.14, "75%"),
    Tkl(0.37, 0.14, "TKL"),
    Full(0.45, 0.14, "100%"),
}

enum class DeskPart { Mat, Wood, Glass }

@Immutable
@Serializable
data class KeyboardBuild(
    val switchId: String = "kbs-cream",
    val spring: Int = 50,
    val lube: Int = 5,
    val film: Boolean = false,
    val stabilizers: Int = 8,
    val layout: BoardLayout = BoardLayout.Size65,
    val case: CasePart = CasePart.Aluminium,
    val caseWall: Int = 5,
    val weight: WeightPart = WeightPart.None,
    val angle: Int = 6,
    val mount: MountPart = MountPart.Gasket,
    val plate: PlatePart = PlatePart.Polycarbonate,
    val plateThickness: Int = 15,
    val flexCuts: Boolean = false,
    val pcbThickness: Int = 16,
    val tape: Int = 0,
    val foam: Int = 5,
    val plateFoam: Int = 0,
    val switchSheet: Boolean = false,
    val profile: CapProfile = CapProfile.Cherry,
    val capMaterial: CapMaterial = CapMaterial.Pbt,
    val capWall: Int = 15,
    val force: Int = 5,
    val desk: DeskPart = DeskPart.Mat,
    val room: Int = 0,
    val low: Int = 0,
    val lowMid: Int = 0,
    val mid: Int = 0,
    val highMid: Int = 0,
    val high: Int = 0,
    val caseColor: Int = 0,
    val capColor: Int = 0,
    val light: Int = 0,
    val blankCaps: Boolean = false,
) {
    fun toCode(): String {
        val body = listOf(
            Version,
            SwitchIds.indexOf(switchId),
            spring,
            lube,
            film.toInt(),
            stabilizers,
            layout.ordinal,
            case.ordinal,
            caseWall,
            weight.ordinal,
            angle,
            mount.ordinal,
            plate.ordinal,
            plateThickness,
            flexCuts.toInt(),
            pcbThickness,
            tape,
            foam,
            plateFoam,
            switchSheet.toInt(),
            profile.ordinal,
            capMaterial.ordinal,
            capWall,
            force,
            desk.ordinal,
            room,
            low + MaxTone,
            lowMid + MaxTone,
            mid + MaxTone,
            highMid + MaxTone,
            high + MaxTone,
            caseColor,
            capColor,
            light,
            blankCaps.toInt(),
        ).map(Int::toByte).toByteArray()
        return Base64.getUrlEncoder().encodeToString(body + checksum(body))
    }

    companion object {
        const val MaxLevel = 10
        const val MaxTone = 6
        const val CodeLength = 48
        const val Picture = "kbsim"
        private const val Version = 2

        val Levels = 0..MaxLevel
        val Tones = -MaxTone..MaxTone
        val Springs = 35..80
        val CaseWalls = 2..12
        val Angles = 0..12
        val PlateThicknesses = 10..30
        val PcbThicknesses = 8..20
        val Tapes = 0..3
        val CapWalls = 10..20
        val CaseColors = 0..13
        val CapColors = 0..13
        val Lights = 0..6

        val SwitchIds = listOf(
            "kbs-cream",
            "kbs-holypanda",
            "kbs-alpaca",
            "kbs-turquoise",
            "kbs-blackink",
            "kbs-redink",
            "kbs-mxblack",
            "kbs-mxbrown",
            "kbs-mxblue",
            "kbs-boxnavy",
            "kbs-buckling",
            "kbs-bluealps",
            "kbs-topre",
        )

        fun fromCode(code: String): KeyboardBuild? {
            if (code.length != CodeLength) return null
            val bytes = runCatching { Base64.getUrlDecoder().decode(code) }.getOrNull() ?: return null
            val body = bytes.copyOf(bytes.size - 1)
            if (body[0].toInt() != Version || bytes.last() != checksum(body)) return null
            return runCatching { Reader(body).readBuild() }.getOrNull()
        }

        private fun checksum(body: ByteArray): Byte =
            body.fold(7) { sum, byte -> (sum * 31 + byte) and 0xFF }.toByte()

        private fun Boolean.toInt() = if (this) 1 else 0
    }

    private class Reader(private val body: ByteArray) {
        private var index = 1

        fun readBuild() = KeyboardBuild(
            switchId = oneOf(SwitchIds),
            spring = number(Springs),
            lube = number(Levels),
            film = flag(),
            stabilizers = number(Levels),
            layout = oneOf(BoardLayout.entries),
            case = oneOf(CasePart.entries),
            caseWall = number(CaseWalls),
            weight = oneOf(WeightPart.entries),
            angle = number(Angles),
            mount = oneOf(MountPart.entries),
            plate = oneOf(PlatePart.entries),
            plateThickness = number(PlateThicknesses),
            flexCuts = flag(),
            pcbThickness = number(PcbThicknesses),
            tape = number(Tapes),
            foam = number(Levels),
            plateFoam = number(Levels),
            switchSheet = flag(),
            profile = oneOf(CapProfile.entries),
            capMaterial = oneOf(CapMaterial.entries),
            capWall = number(CapWalls),
            force = number(Levels),
            desk = oneOf(DeskPart.entries),
            room = number(Levels),
            low = tone(),
            lowMid = tone(),
            mid = tone(),
            highMid = tone(),
            high = tone(),
            caseColor = number(CaseColors),
            capColor = number(CapColors),
            light = number(Lights),
            blankCaps = flag(),
        )

        private fun <T> oneOf(options: List<T>): T = options[body[index++].toInt()]

        private fun number(range: IntRange): Int =
            body[index++].toInt().also { require(it in range) }

        private fun flag(): Boolean = number(0..1) == 1

        private fun tone(): Int = number(0..2 * MaxTone) - MaxTone
    }
}
