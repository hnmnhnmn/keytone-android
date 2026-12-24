package com.mapdev.keytone.feature.builds

import androidx.compose.runtime.Composable
import androidx.compose.ui.res.stringResource
import com.mapdev.keytone.core.model.CasePart
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.KeycapPart
import com.mapdev.keytone.core.model.Material
import com.mapdev.keytone.core.model.MountPart
import com.mapdev.keytone.core.model.PlatePart
import com.mapdev.keytone.core.model.SoundCatalog

val CasePart.label: Int get() = material.label

val PlatePart.label: Int get() = material.label

val MountPart.label: Int
    get() = when (this) {
        MountPart.Tray -> R.string.mount_tray
        MountPart.Top -> R.string.mount_top
        MountPart.Gasket -> R.string.mount_gasket
    }

val KeycapPart.label: Int
    get() = when (this) {
        KeycapPart.AbsCherry -> R.string.keycap_abs_cherry
        KeycapPart.PbtCherry -> R.string.keycap_pbt_cherry
        KeycapPart.PbtLow -> R.string.keycap_pbt_low
        KeycapPart.AbsSa -> R.string.keycap_abs_sa
        KeycapPart.PbtTall -> R.string.keycap_pbt_sa
        KeycapPart.Ceramic -> R.string.material_ceramic
    }

private val Material.label: Int
    get() = when (this) {
        Material.Abs, Material.Pbt -> R.string.material_plastic
        Material.Polycarbonate -> R.string.material_polycarbonate
        Material.Acrylic -> R.string.material_acrylic
        Material.Pom -> R.string.material_pom
        Material.Fr4 -> R.string.material_fr4
        Material.CarbonFiber -> R.string.material_carbon
        Material.Wood -> R.string.material_wood
        Material.Aluminium -> R.string.material_aluminium
        Material.Steel -> R.string.material_steel
        Material.Brass -> R.string.material_brass
        Material.Ceramic -> R.string.material_ceramic
    }

@Composable
fun partsSummary(build: KeyboardBuild, catalog: SoundCatalog): String = listOf(
    catalog.banks[build.switchId]?.name.orEmpty(),
    stringResource(build.case.label),
    stringResource(build.mount.label),
    stringResource(build.keycap.label),
).joinToString(" · ")
