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
}

// Share codes store the position of each entry, so new entries go at the end.
enum class CasePart(val material: Material, val thickness: Double) {
    Plastic(Material.Abs, 0.0025),
    Polycarbonate(Material.Polycarbonate, 0.006),
    Acrylic(Material.Acrylic, 0.006),
    Wood(Material.Wood, 0.008),
    Aluminium(Material.Aluminium, 0.005),
    Brass(Material.Brass, 0.005),
}

enum class PlatePart(val material: Material) {
    Aluminium(Material.Aluminium),
    Brass(Material.Brass),
    Steel(Material.Steel),
    CarbonFiber(Material.CarbonFiber),
    Fr4(Material.Fr4),
    Polycarbonate(Material.Polycarbonate),
    Pom(Material.Pom),
}

enum class KeycapPart(val material: Material, val wall: Double, val height: Double) {
    AbsCherry(Material.Abs, 0.0015, 0.0094),
    PbtCherry(Material.Pbt, 0.0015, 0.0094),
    PbtLow(Material.Pbt, 0.0012, 0.0055),
    AbsSa(Material.Abs, 0.0018, 0.0145),
    PbtTall(Material.Pbt, 0.0018, 0.0145),
    Ceramic(Material.Ceramic, 0.0018, 0.0094),
}

enum class MountPart(val coupling: Double, val loss: Double) {
    Tray(0.90, 0.010),
    Top(0.60, 0.018),
    Gasket(0.22, 0.060),
}

@Immutable
@Serializable
data class KeyboardBuild(
    val switchId: String = "kbs-cream",
    val case: CasePart = CasePart.Aluminium,
    val plate: PlatePart = PlatePart.Polycarbonate,
    val mount: MountPart = MountPart.Gasket,
    val keycap: KeycapPart = KeycapPart.PbtCherry,
    val foam: Int = 5,
    val lube: Int = 5,
    val low: Int = 0,
    val mid: Int = 0,
    val high: Int = 0,
) {
    fun toCode(): String {
        val body = byteArrayOf(
            Version,
            SwitchIds.indexOf(switchId).toByte(),
            case.ordinal.toByte(),
            plate.ordinal.toByte(),
            mount.ordinal.toByte(),
            keycap.ordinal.toByte(),
            foam.toByte(),
            lube.toByte(),
            (low + MaxTone).toByte(),
            (mid + MaxTone).toByte(),
            (high + MaxTone).toByte(),
        )
        return Base64.getUrlEncoder().encodeToString(body + checksum(body))
    }

    companion object {
        const val MaxLevel = 10
        const val MaxTone = 6
        const val CodeLength = 16
        const val Picture = "kbsim"
        private const val Version: Byte = 1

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
            if (body[0] != Version || bytes.last() != checksum(body)) return null
            fun level(index: Int) = body[index].toInt().takeIf { it in 0..MaxLevel }
            fun tone(index: Int) = (body[index] - MaxTone).takeIf { it in -MaxTone..MaxTone }
            return KeyboardBuild(
                switchId = SwitchIds.getOrNull(body[1].toInt()) ?: return null,
                case = CasePart.entries.getOrNull(body[2].toInt()) ?: return null,
                plate = PlatePart.entries.getOrNull(body[3].toInt()) ?: return null,
                mount = MountPart.entries.getOrNull(body[4].toInt()) ?: return null,
                keycap = KeycapPart.entries.getOrNull(body[5].toInt()) ?: return null,
                foam = level(6) ?: return null,
                lube = level(7) ?: return null,
                low = tone(8) ?: return null,
                mid = tone(9) ?: return null,
                high = tone(10) ?: return null,
            )
        }

        private fun checksum(body: ByteArray): Byte =
            body.fold(7) { sum, byte -> (sum * 31 + byte) and 0xFF }.toByte()
    }
}
