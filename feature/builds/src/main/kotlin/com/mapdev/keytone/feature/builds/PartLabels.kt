package com.mapdev.keytone.feature.builds

import androidx.compose.runtime.Composable
import androidx.compose.ui.res.stringResource
import com.mapdev.keytone.core.model.CapMaterial
import com.mapdev.keytone.core.model.CapProfile
import com.mapdev.keytone.core.model.CasePart
import com.mapdev.keytone.core.model.DeskPart
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.Material
import com.mapdev.keytone.core.model.MountPart
import com.mapdev.keytone.core.model.PlatePart
import com.mapdev.keytone.core.model.SoundCatalog
import com.mapdev.keytone.core.model.WeightPart

val CasePart.label: Int get() = material.label

val PlatePart.label: Int get() = material.label

val MountPart.label: Int
    get() = when (this) {
        MountPart.Tray -> R.string.mount_tray
        MountPart.Top -> R.string.mount_top
        MountPart.Gasket -> R.string.mount_gasket
        MountPart.Sandwich -> R.string.mount_sandwich
        MountPart.ORing -> R.string.mount_oring
        MountPart.LeafSpring -> R.string.mount_leaf
    }

val WeightPart.label: Int get() = material?.label ?: R.string.weight_none

val CapMaterial.label: Int
    get() = when (this) {
        CapMaterial.Abs -> R.string.material_abs
        CapMaterial.Pbt -> R.string.material_pbt
        else -> material.label
    }

val CapProfile.label: Int
    get() = when (this) {
        CapProfile.Cherry -> R.string.profile_cherry
        CapProfile.Oem -> R.string.profile_oem
        CapProfile.Sa -> R.string.profile_sa
        CapProfile.Xda -> R.string.profile_xda
        CapProfile.Dsa -> R.string.profile_dsa
        CapProfile.Low -> R.string.cap_low
    }

val DeskPart.label: Int
    get() = when (this) {
        DeskPart.Mat -> R.string.desk_mat
        DeskPart.Wood -> R.string.material_wood
        DeskPart.Glass -> R.string.material_glass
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
        Material.Copper -> R.string.material_copper
        Material.Titanium -> R.string.material_titanium
        Material.Ceramic -> R.string.material_ceramic
    }

@Composable
fun partsSummary(build: KeyboardBuild, catalog: SoundCatalog): String = listOf(
    catalog.banks[build.switchId]?.name.orEmpty(),
    build.layout.label,
    stringResource(build.case.label),
    stringResource(build.mount.label),
    "${stringResource(build.capMaterial.label)} ${stringResource(build.profile.label)}",
).joinToString(" · ")
