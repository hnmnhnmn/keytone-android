package com.mapdev.keytone.core.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.KeyboardArrowRight
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExperimentalMaterial3ExpressiveApi
import androidx.compose.material3.Icon
import androidx.compose.material3.ListItemDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.RadioButton
import androidx.compose.material3.SegmentedListItem
import androidx.compose.material3.Slider
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.toggleableState
import androidx.compose.ui.state.ToggleableState
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.mapdev.keytone.core.ui.theme.unbounded
import kotlin.math.roundToInt

@OptIn(ExperimentalMaterial3Api::class, ExperimentalMaterial3ExpressiveApi::class)
@Composable
fun TabTopBar(title: String, actions: @Composable RowScope.() -> Unit = {}) {
    TopAppBar(
        title = {
            Text(
                text = title,
                style = MaterialTheme.typography.headlineSmall.copy(fontFamily = unbounded),
                fontWeight = FontWeight.Bold,
            )
        },
        subtitle = {},
        actions = actions,
        titleHorizontalAlignment = Alignment.CenterHorizontally,
        colors = appTopBarColors,
    )
}

@Composable
fun SectionTitle(text: String, modifier: Modifier = Modifier) {
    Text(
        text = text,
        style = MaterialTheme.typography.titleSmall,
        color = MaterialTheme.colorScheme.primary,
        modifier = modifier.padding(start = 16.dp, top = 24.dp, bottom = 8.dp),
    )
}

@Composable
fun LinkItem(
    title: String,
    icon: ImageVector,
    index: Int,
    count: Int,
    onClick: () -> Unit,
    supporting: String? = null,
) {
    Item(
        title = title,
        supporting = supporting,
        index = index,
        count = count,
        onClick = onClick,
        leading = { ItemIcon(icon) },
        trailing = {
            Icon(
                Icons.AutoMirrored.Rounded.KeyboardArrowRight,
                contentDescription = null,
                tint = MaterialTheme.colorScheme.primary,
            )
        },
    )
}

@Composable
fun ToggleItem(
    title: String,
    checked: Boolean,
    index: Int,
    count: Int,
    onCheckedChange: (Boolean) -> Unit,
    supporting: String? = null,
    icon: ImageVector? = null,
) {
    Item(
        title = title,
        supporting = supporting,
        index = index,
        count = count,
        onClick = { onCheckedChange(!checked) },
        leading = icon?.let { { ItemIcon(it) } },
        trailing = { Switch(checked = checked, onCheckedChange = null) },
        modifier = Modifier.semantics {
            role = Role.Switch
            toggleableState = ToggleableState(checked)
        },
    )
}

@Composable
fun ChoiceItem(
    title: String,
    isSelected: Boolean,
    index: Int,
    count: Int,
    onClick: () -> Unit,
    supporting: String? = null,
    leading: (@Composable () -> Unit)? = null,
) {
    Item(
        title = title,
        supporting = supporting,
        index = index,
        count = count,
        onClick = onClick,
        leading = leading,
        trailing = { RadioButton(selected = isSelected, onClick = null) },
        modifier = Modifier.semantics {
            role = Role.RadioButton
            selected = isSelected
        },
    )
}

@OptIn(ExperimentalMaterial3ExpressiveApi::class)
@Composable
fun VolumeItem(
    title: String,
    value: Float,
    onValueChange: (Float) -> Unit,
    modifier: Modifier = Modifier,
) {
    var current by remember(value) { mutableFloatStateOf(value) }
    Surface(
        shape = MaterialTheme.shapes.largeIncreased,
        color = MaterialTheme.colorScheme.surfaceContainer,
        modifier = modifier.fillMaxWidth(),
    ) {
        Column(modifier = Modifier.padding(horizontal = 16.dp, vertical = 12.dp)) {
            Row {
                Text(
                    text = title,
                    style = MaterialTheme.typography.bodyLarge,
                    modifier = Modifier.weight(1f),
                )
                Text(
                    text = "${(current * 100).roundToInt()}%",
                    style = MaterialTheme.typography.labelLarge,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
            }
            Slider(
                value = current,
                onValueChange = { current = it },
                onValueChangeFinished = { onValueChange(current) },
                modifier = Modifier.semantics { contentDescription = title },
            )
        }
    }
}

@OptIn(ExperimentalMaterial3ExpressiveApi::class)
@Composable
private fun Item(
    title: String,
    supporting: String?,
    index: Int,
    count: Int,
    onClick: () -> Unit,
    leading: (@Composable () -> Unit)?,
    trailing: @Composable () -> Unit,
    modifier: Modifier = Modifier,
) {
    Column {
        SegmentedListItem(
            onClick = onClick,
            shapes = if (count == 1) {
                singleSettingsItemShapes
            } else {
                ListItemDefaults.segmentedShapes(index, count)
            },
            colors = settingsListItemColors,
            leadingContent = leading,
            trailingContent = trailing,
            supportingContent = supporting?.let { { Text(it) } },
            modifier = modifier,
        ) {
            Text(title)
        }
        if (index < count - 1) Spacer(Modifier.height(2.dp))
    }
}

@Composable
fun ItemIcon(icon: ImageVector) {
    Icon(
        icon,
        contentDescription = null,
        modifier = Modifier
            .background(MaterialTheme.colorScheme.secondaryContainer, cookieShape(4))
            .padding(8.dp),
    )
}
