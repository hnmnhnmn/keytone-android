package com.mapdev.keytone.feature.builds

import androidx.annotation.StringRes
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Block
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.PrimaryScrollableTabRow
import androidx.compose.material3.Slider
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.Tab
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.unit.dp
import com.mapdev.keytone.core.audio.BuildSound
import com.mapdev.keytone.core.build3d.BuildLook
import com.mapdev.keytone.core.build3d.materialColor
import com.mapdev.keytone.core.model.BoardLayout
import com.mapdev.keytone.core.model.CapMaterial
import com.mapdev.keytone.core.model.CapProfile
import com.mapdev.keytone.core.model.CasePart
import com.mapdev.keytone.core.model.DeskPart
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.MountPart
import com.mapdev.keytone.core.model.PlatePart
import com.mapdev.keytone.core.model.SoundCatalog
import com.mapdev.keytone.core.model.WeightPart
import java.text.NumberFormat
import kotlin.math.roundToInt

enum class BuildSection(@param:StringRes val label: Int) {
    Switch(R.string.part_switch),
    Keycaps(R.string.part_keycap),
    Case(R.string.part_case),
    Board(R.string.section_board),
    Foam(R.string.part_foam),
    Sound(R.string.section_sound),
}

@Composable
fun SectionTabs(selected: BuildSection, onSelect: (BuildSection) -> Unit) {
    PrimaryScrollableTabRow(
        selectedTabIndex = selected.ordinal,
        edgePadding = 0.dp,
        containerColor = Color.Transparent,
        divider = {},
    ) {
        BuildSection.entries.forEach { section ->
            Tab(
                selected = section == selected,
                onClick = { onSelect(section) },
                text = { Text(stringResource(section.label), maxLines = 1) },
                unselectedContentColor = MaterialTheme.colorScheme.onSurfaceVariant,
            )
        }
    }
}

@Composable
fun BuildOptions(
    section: BuildSection,
    state: BuildState,
    catalog: SoundCatalog,
    onChange: (KeyboardBuild) -> Unit,
) {
    val build = state.build
    when (section) {
        BuildSection.Switch -> SwitchOptions(build, catalog, onChange)
        BuildSection.Keycaps -> KeycapOptions(build, onChange)
        BuildSection.Case -> CaseOptions(build, onChange)
        BuildSection.Board -> BoardOptions(build, onChange)
        BuildSection.Foam -> FoamOptions(build, onChange)
        BuildSection.Sound -> SoundOptions(state, onChange)
    }
}

@Composable
private fun SwitchOptions(
    build: KeyboardBuild,
    catalog: SoundCatalog,
    onChange: (KeyboardBuild) -> Unit,
) {
    Picker(R.string.part_switch, KeyboardBuild.SwitchIds, build.switchId, {
        catalog.banks[it]?.name.orEmpty()
    }) { onChange(build.copy(switchId = it)) }
    Panel {
        Level(R.string.switch_spring, build.spring, KeyboardBuild.Springs, { "$it g" }) {
            onChange(build.copy(spring = it))
        }
        Level(R.string.part_lube, build.lube, KeyboardBuild.Levels) { onChange(build.copy(lube = it)) }
        Level(R.string.stabilizers, build.stabilizers, KeyboardBuild.Levels) {
            onChange(build.copy(stabilizers = it))
        }
        Toggle(R.string.switch_film, build.film) { onChange(build.copy(film = it)) }
    }
}

@Composable
private fun KeycapOptions(build: KeyboardBuild, onChange: (KeyboardBuild) -> Unit) {
    Picker(R.string.cap_profile, CapProfile.entries, build.profile, { stringResource(it.label) }) {
        onChange(build.copy(profile = it))
    }
    Picker(R.string.cap_material, CapMaterial.entries, build.capMaterial, { stringResource(it.label) }) {
        onChange(build.copy(capMaterial = it))
    }
    Panel {
        Swatches(
            title = R.string.cap_color,
            colors = BuildLook.caps.map { listOf(it.base, it.modifier, it.accent) },
            selected = build.capColor,
        ) { onChange(build.copy(capColor = it)) }
        Level(R.string.wall_thickness, build.capWall, KeyboardBuild.CapWalls, ::tenths) {
            onChange(build.copy(capWall = it))
        }
        Toggle(R.string.blank_caps, build.blankCaps) { onChange(build.copy(blankCaps = it)) }
    }
}

@Composable
private fun CaseOptions(build: KeyboardBuild, onChange: (KeyboardBuild) -> Unit) {
    Picker(R.string.board_size, BoardLayout.entries, build.layout, { it.label }) {
        onChange(build.copy(layout = it))
    }
    Picker(R.string.cap_material, CasePart.entries, build.case, { stringResource(it.label) }) {
        onChange(build.copy(case = it))
    }
    Panel {
        Swatches(
            title = R.string.case_color,
            colors = BuildLook.cases.map { listOf(it ?: materialColor(build.case.material)) },
            selected = build.caseColor,
        ) { onChange(build.copy(caseColor = it)) }
        Level(R.string.wall_thickness, build.caseWall, KeyboardBuild.CaseWalls, { "$it mm" }) {
            onChange(build.copy(caseWall = it))
        }
        Level(R.string.typing_angle, build.angle, KeyboardBuild.Angles, { "$it°" }) {
            onChange(build.copy(angle = it))
        }
    }
    Picker(R.string.part_weight, WeightPart.entries, build.weight, { stringResource(it.label) }) {
        onChange(build.copy(weight = it))
    }
}

@Composable
private fun BoardOptions(build: KeyboardBuild, onChange: (KeyboardBuild) -> Unit) {
    Picker(R.string.part_mount, MountPart.entries, build.mount, { stringResource(it.label) }) {
        onChange(build.copy(mount = it))
    }
    Picker(R.string.part_plate, PlatePart.entries, build.plate, { stringResource(it.label) }) {
        onChange(build.copy(plate = it))
    }
    Panel {
        Level(R.string.plate_thickness, build.plateThickness, KeyboardBuild.PlateThicknesses, ::tenths) {
            onChange(build.copy(plateThickness = it))
        }
        Level(R.string.pcb_thickness, build.pcbThickness, KeyboardBuild.PcbThicknesses, ::tenths) {
            onChange(build.copy(pcbThickness = it))
        }
        Toggle(R.string.flex_cuts, build.flexCuts) { onChange(build.copy(flexCuts = it)) }
    }
    Panel {
        Swatches(
            title = R.string.light,
            colors = BuildLook.lights.map(::listOfNotNull),
            selected = build.light,
        ) { onChange(build.copy(light = it)) }
    }
}

@Composable
private fun FoamOptions(build: KeyboardBuild, onChange: (KeyboardBuild) -> Unit) {
    Panel {
        Level(R.string.foam_case, build.foam, KeyboardBuild.Levels) { onChange(build.copy(foam = it)) }
        Level(R.string.foam_plate, build.plateFoam, KeyboardBuild.Levels) {
            onChange(build.copy(plateFoam = it))
        }
        Level(R.string.tape_layers, build.tape, KeyboardBuild.Tapes) { onChange(build.copy(tape = it)) }
        Toggle(R.string.foam_switch, build.switchSheet) { onChange(build.copy(switchSheet = it)) }
    }
}

@Composable
private fun SoundOptions(state: BuildState, onChange: (KeyboardBuild) -> Unit) {
    val build = state.build
    Panel {
        Text(stringResource(R.string.equalizer), style = MaterialTheme.typography.titleMedium)
        Spectrum(state.character?.spectrum.orEmpty())
        val tones = listOf<Pair<Int, (Int) -> KeyboardBuild>>(
            build.low to { build.copy(low = it) },
            build.lowMid to { build.copy(lowMid = it) },
            build.mid to { build.copy(mid = it) },
            build.highMid to { build.copy(highMid = it) },
            build.high to { build.copy(high = it) },
        )
        tones.forEachIndexed { index, (value, change) ->
            Level(frequency(BuildSound.ToneHz[index]), value, KeyboardBuild.Tones, ::decibels) { onChange(change(it)) }
        }
    }
    Panel {
        Level(R.string.typing_force, build.force, KeyboardBuild.Levels) { onChange(build.copy(force = it)) }
        Level(R.string.room, build.room, KeyboardBuild.Levels) { onChange(build.copy(room = it)) }
    }
    Picker(R.string.desk, DeskPart.entries, build.desk, { stringResource(it.label) }) {
        onChange(build.copy(desk = it))
    }
}

private fun tenths(value: Int) = "${NumberFormat.getInstance().format(value / 10.0)} mm"

private fun decibels(value: Int) = if (value > 0) "+$value dB" else "$value dB"

private fun frequency(hz: Int) =
    if (hz < 1_000) "$hz Hz" else "${NumberFormat.getInstance().format(hz / 1_000.0)} kHz"

@Composable
private fun Spectrum(levels: List<Float>) {
    val color = MaterialTheme.colorScheme.primary
    Canvas(
        Modifier
            .fillMaxWidth()
            .height(56.dp),
    ) {
        if (levels.isEmpty()) return@Canvas
        val step = size.width / levels.size
        val bar = step * 0.7f
        levels.forEachIndexed { index, level ->
            val height = (size.height * level).coerceAtLeast(2.dp.toPx())
            drawRoundRect(
                color = color.copy(alpha = 0.4f + 0.6f * level.coerceIn(0f, 1f)),
                topLeft = Offset(step * index + (step - bar) / 2, size.height - height),
                size = Size(bar, height),
                cornerRadius = CornerRadius(bar / 3),
            )
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun <T> Picker(
    @StringRes title: Int,
    options: List<T>,
    selected: T,
    label: @Composable (T) -> String,
    onSelect: (T) -> Unit,
) {
    Panel {
        Text(stringResource(title), style = MaterialTheme.typography.titleMedium)
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            options.forEach { option ->
                FilterChip(
                    selected = option == selected,
                    onClick = { onSelect(option) },
                    label = { Text(label(option)) },
                )
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun Swatches(
    @StringRes title: Int,
    colors: List<List<Color>>,
    selected: Int,
    onSelect: (Int) -> Unit,
) {
    val name = stringResource(title)
    Text(name, style = MaterialTheme.typography.titleMedium)
    FlowRow(
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        colors.forEachIndexed { index, parts ->
            val isSelected = index == selected
            Surface(
                shape = CircleShape,
                color = MaterialTheme.colorScheme.surfaceContainerHighest,
                border = BorderStroke(
                    width = if (isSelected) 3.dp else 1.dp,
                    color = if (isSelected) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.outlineVariant,
                ),
                modifier = Modifier
                    .size(48.dp)
                    .clip(CircleShape)
                    .selectable(selected = isSelected, role = Role.RadioButton) { onSelect(index) }
                    .semantics { contentDescription = "$name ${index + 1}" },
            ) {
                if (parts.isEmpty()) {
                    Icon(
                        Icons.Rounded.Block,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(12.dp),
                    )
                } else {
                    Canvas(
                        Modifier
                            .padding(6.dp)
                            .clip(CircleShape),
                    ) {
                        val width = size.width / parts.size
                        parts.forEachIndexed { part, color ->
                            drawRect(color, Offset(width * part, 0f), Size(width + 1f, size.height))
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun Toggle(@StringRes title: Int, isOn: Boolean, onChange: (Boolean) -> Unit) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        modifier = Modifier
            .fillMaxWidth()
            .toggleable(value = isOn, role = Role.Switch, onValueChange = onChange),
    ) {
        Text(
            text = stringResource(title),
            style = MaterialTheme.typography.bodyLarge,
            modifier = Modifier
                .weight(1f)
                .padding(vertical = 12.dp),
        )
        Switch(checked = isOn, onCheckedChange = null)
    }
}

@Composable
private fun Level(
    @StringRes title: Int,
    value: Int,
    range: IntRange,
    format: (Int) -> String = Int::toString,
    onChange: (Int) -> Unit,
) = Level(stringResource(title), value, range, format, onChange)

@Composable
private fun Level(
    title: String,
    value: Int,
    range: IntRange,
    format: (Int) -> String,
    onChange: (Int) -> Unit,
) {
    val shown = format(value)
    Column {
        Row {
            Text(
                text = title,
                style = MaterialTheme.typography.bodyLarge,
                modifier = Modifier.weight(1f),
            )
            Text(
                text = shown,
                style = MaterialTheme.typography.labelLarge,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
        }
        Slider(
            value = value.toFloat(),
            onValueChange = { onChange(it.roundToInt()) },
            valueRange = range.first.toFloat()..range.last.toFloat(),
            steps = range.last - range.first - 1,
            modifier = Modifier.semantics {
                contentDescription = title
                stateDescription = shown
            },
        )
    }
}
