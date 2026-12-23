package com.mapdev.keytone.feature.preferences

import androidx.annotation.StringRes
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.BrightnessAuto
import androidx.compose.material.icons.rounded.Contrast
import androidx.compose.material.icons.rounded.DarkMode
import androidx.compose.material.icons.rounded.LightMode
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.ui.R as UiR
import com.mapdev.keytone.core.ui.components.DetailScaffold
import com.mapdev.keytone.core.ui.components.ToggleItem
import dev.sautao.productbase.core.common.ThemeMode

private val ThemeChoices = listOf(ThemeMode.SYSTEM, ThemeMode.LIGHT, ThemeMode.DARK)

@Composable
fun AppearanceScreen(
    onBack: () -> Unit,
    viewModel: AppearanceViewModel = hiltViewModel(),
) {
    val appearance by viewModel.appearance.collectAsStateWithLifecycle()
    val isDark = when (appearance.themeMode) {
        ThemeMode.SYSTEM -> isSystemInDarkTheme()
        ThemeMode.LIGHT -> false
        ThemeMode.DARK -> true
    }
    DetailScaffold(title = stringResource(R.string.appearance), onBack = onBack) { padding ->
        Column(
            verticalArrangement = Arrangement.spacedBy(16.dp),
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(padding)
                .padding(16.dp),
        ) {
            Row(
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                modifier = Modifier.selectableGroup(),
            ) {
                ThemeChoices.forEach { theme ->
                    ThemeCard(
                        theme = theme,
                        isSelected = theme == appearance.themeMode,
                        onClick = { viewModel.setThemeMode(theme) },
                        modifier = Modifier.weight(1f),
                    )
                }
            }
            if (isDark) {
                ToggleItem(
                    title = stringResource(R.string.pure_dark),
                    supporting = stringResource(R.string.pure_dark_description),
                    icon = Icons.Rounded.Contrast,
                    checked = appearance.isPureDark,
                    index = 0,
                    count = 1,
                    onCheckedChange = viewModel::setPureDark,
                )
            }
        }
    }
}

@Composable
private fun ThemeCard(
    theme: ThemeMode,
    isSelected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val colors = MaterialTheme.colorScheme
    val icon = when (theme) {
        ThemeMode.SYSTEM -> Icons.Rounded.BrightnessAuto
        ThemeMode.LIGHT -> Icons.Rounded.LightMode
        ThemeMode.DARK -> Icons.Rounded.DarkMode
    }
    Surface(
        selected = isSelected,
        onClick = onClick,
        shape = MaterialTheme.shapes.large,
        color = if (isSelected) colors.primary else colors.surfaceContainer,
        contentColor = if (isSelected) colors.onPrimary else colors.onSurface,
        modifier = modifier,
    ) {
        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(8.dp),
            modifier = Modifier.padding(vertical = 20.dp, horizontal = 4.dp),
        ) {
            Icon(icon, contentDescription = null)
            Text(
                text = stringResource(theme.label),
                style = MaterialTheme.typography.labelLarge,
                textAlign = TextAlign.Center,
            )
        }
    }
}

@get:StringRes
internal val ThemeMode.label: Int
    get() = when (this) {
        ThemeMode.SYSTEM -> UiR.string.follow_system
        ThemeMode.LIGHT -> R.string.light
        ThemeMode.DARK -> R.string.dark
    }
