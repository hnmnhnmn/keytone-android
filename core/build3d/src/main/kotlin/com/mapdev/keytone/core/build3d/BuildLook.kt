package com.mapdev.keytone.core.build3d

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import com.mapdev.keytone.core.model.BoardLayout
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.Material
import org.json.JSONObject

data class CapColors(
    val base: Color,
    val modifier: Color,
    val accent: Color,
    val baseLegend: Color,
    val modifierLegend: Color,
    val accentLegend: Color,
)

object BuildLook {
    private val Ink = Color(0xFF333A45)
    private val Paper = Color(0xFFF3EFE6)
    private val Gold = Color(0xFFD9B25C)

    val caps: List<CapColors> = listOf(
        capColors(0xFFE9E4D8, 0xFF4A5563, 0xFFD9643A, modifierLegend = Paper),
        capColors(0xFFF5F5F3, 0xFFDADDE2, 0xFF3F6FD8),
        capColors(0xFF2B2E34, 0xFF1D1F24, 0xFFE0B040, Paper, Paper, Ink),
        capColors(0xFFF6DDE3, 0xFFE79AB0, 0xFF8E4B64),
        capColors(0xFFDDEBDD, 0xFF6F9A7C, 0xFFE9C46A, modifierLegend = Paper, accentLegend = Ink),
        capColors(0xFF27406B, 0xFF1A2B4C, 0xFFE4572E, Paper, Paper),
        capColors(0xFFE7E0F5, 0xFF7F6BB3, 0xFF3BB7B0, modifierLegend = Paper),
        capColors(0xFFD8D3C4, 0xFFA8A294, 0xFF8C3B34),
        capColors(0xFFF7E7C4, 0xFF7A4B2B, 0xFFC8862F, modifierLegend = Paper),
        capColors(0xFFCFE8F2, 0xFF3C7FA5, 0xFFF2705B, modifierLegend = Paper),
        capColors(0xFFE2B84C, 0xFFC99A35, 0xFFF3D98A, accentLegend = Ink),
        capColors(0xFF1B1A1D, 0xFF1B1A1D, 0xFF242126, Gold, Gold, Gold),
        capColors(0xFFC9CDD3, 0xFFB3B8C0, 0xFF9BA1AA, accentLegend = Ink),
        capColors(0xFF3A3D43, 0xFF2C2F34, 0xFFE9EAEC, Paper, Paper, Ink),
    )

    val cases: List<Color?> = listOf(
        null,
        Color(0xFF24262B),
        Color(0xFFEDEEF0),
        Color(0xFF27364F),
        Color(0xFF3F5F4C),
        Color(0xFF7D2F3A),
        Color(0xFFD9A7B4),
        Color(0xFF7E8FB8),
        Color(0xFFD8C39A),
        Color(0xFFE0B245),
        Color(0xFF5B2A57),
        Color(0xFFB9A5D6),
        Color(0xFF4A6076),
        Color(0xFF8A7864),
    )

    val lights: List<Color?> = listOf(
        null,
        Color(0xFFFFF1D6),
        Color(0xFFFF5A4F),
        Color(0xFFFFA63D),
        Color(0xFF4FE08A),
        Color(0xFF46C8FF),
        Color(0xFFB06BFF),
    )

    fun caps(build: KeyboardBuild): CapColors = caps[build.capColor.coerceIn(caps.indices)]

    fun toJson(build: KeyboardBuild): String {
        val caps = caps(build)
        val colors = JSONObject()
            .put("base", caps.base.toHex())
            .put("modifier", caps.modifier.toHex())
            .put("accent", caps.accent.toHex())
            .put("baseLegend", caps.baseLegend.toHex())
            .put("modifierLegend", caps.modifierLegend.toHex())
            .put("accentLegend", caps.accentLegend.toHex())
        return JSONObject()
            .put("layout", build.layout.id)
            .put("caseMaterial", build.case.material.name)
            .put("caseWall", build.caseWall)
            .put("caseColor", cases[build.caseColor.coerceIn(cases.indices)]?.toHex() ?: JSONObject.NULL)
            .put("weight", build.weight.name)
            .put("angle", build.angle)
            .put("mount", build.mount.name)
            .put("plate", build.plate.material.name)
            .put("plateThickness", build.plateThickness)
            .put("flexCuts", build.flexCuts)
            .put("pcbThickness", build.pcbThickness)
            .put("tape", build.tape)
            .put("foam", build.foam)
            .put("plateFoam", build.plateFoam)
            .put("switchSheet", build.switchSheet)
            .put("switchId", build.switchId)
            .put("film", build.film)
            .put("profile", build.profile.name)
            .put("capMaterial", build.capMaterial.name)
            .put("capWall", build.capWall)
            .put("colors", colors)
            .put("blankCaps", build.blankCaps)
            .put("light", lights[build.light.coerceIn(lights.indices)]?.toHex() ?: JSONObject.NULL)
            .put("desk", build.desk.name)
            .toString()
    }

    private val BoardLayout.id: Any
        get() = when (this) {
            BoardLayout.Size60 -> 60
            BoardLayout.Size65 -> 65
            BoardLayout.Size75 -> 75
            BoardLayout.Tkl -> "tkl"
            BoardLayout.Full -> 100
        }

    private fun Color.toHex() = "#%06x".format(toArgb() and 0xFFFFFF)

    private fun capColors(
        base: Long,
        modifier: Long,
        accent: Long,
        baseLegend: Color = Ink,
        modifierLegend: Color = Ink,
        accentLegend: Color = Paper,
    ) = CapColors(Color(base), Color(modifier), Color(accent), baseLegend, modifierLegend, accentLegend)
}

fun materialColor(material: Material): Color = when (material) {
    Material.Polycarbonate -> Color(0xB3DCE6F0)
    Material.Acrylic -> Color(0x99B9DDF5)
    Material.Wood -> Color(0xFF9A6A43)
    Material.Aluminium -> Color(0xFFA9B1BC)
    Material.Brass -> Color(0xFFC9A24B)
    Material.Copper -> Color(0xFFBF7650)
    Material.Titanium -> Color(0xFF8F8B88)
    Material.Steel -> Color(0xFF87909B)
    Material.CarbonFiber -> Color(0xFF2B2E33)
    Material.Fr4 -> Color(0xFF3F7A58)
    Material.Pom -> Color(0xFFF2F2EE)
    Material.Ceramic -> Color(0xFFFBFCFF)
    Material.Abs -> Color(0xFF565C66)
    Material.Pbt -> Color(0xFFE3E4E8)
}
