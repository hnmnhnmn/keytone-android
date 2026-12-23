package com.mapdev.keytone.feature.preferences

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.VolumeOff
import androidx.compose.material.icons.rounded.Code
import androidx.compose.material.icons.rounded.ColorLens
import androidx.compose.material.icons.rounded.GraphicEq
import androidx.compose.material.icons.rounded.Keyboard
import androidx.compose.material.icons.rounded.Language
import androidx.compose.material.icons.rounded.Palette
import androidx.compose.material.icons.rounded.Pin
import androidx.compose.material.icons.rounded.TextFields
import androidx.compose.material.icons.rounded.Translate
import androidx.compose.material.icons.rounded.Vibration
import androidx.compose.material.icons.rounded.ZoomIn
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.model.TypingLanguage
import com.mapdev.keytone.core.ui.R as UiR
import com.mapdev.keytone.core.ui.components.LinkItem
import com.mapdev.keytone.core.ui.components.SectionTitle
import com.mapdev.keytone.core.ui.components.TabTopBar
import com.mapdev.keytone.core.ui.components.ToggleItem
import com.mapdev.keytone.core.ui.components.appTopBarColors
import com.mapdev.keytone.core.ui.components.combinePadding
import com.mapdev.keytone.core.ui.components.openInputMethodSettings
import com.mapdev.keytone.core.ui.locale.AppLocaleManager
import com.mapdev.keytone.core.ui.locale.AppLocaleState
import com.mapdev.keytone.core.ui.locale.localizedDisplayName

@Composable
fun SettingsScreen(
    contentPadding: PaddingValues,
    versionName: String,
    supportedLocales: String,
    onOpenAppearance: () -> Unit,
    onOpenKeyboardTheme: () -> Unit,
    onOpenCredits: () -> Unit,
    onOpenLicenses: () -> Unit,
    viewModel: SettingsViewModel = hiltViewModel(),
) {
    val settings by viewModel.settings.collectAsStateWithLifecycle()
    val appearance by viewModel.appearance.collectAsStateWithLifecycle()
    val context = LocalContext.current
    val localeManager = remember(supportedLocales) { AppLocaleManager(supportedLocales) }
    val localeState = localeManager.rememberAppLocaleState()
    val currentLocale = localeState.supportedLocales.firstOrNull(localeState::isCurrentLanguage)
        ?: AppLocaleState.AppLocale.FollowSystem
    var showLanguageSheet by rememberSaveable { mutableStateOf(false) }
    Scaffold(
        topBar = { TabTopBar(stringResource(UiR.string.settings)) },
        containerColor = appTopBarColors.containerColor,
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(combinePadding(padding, contentPadding))
                .padding(horizontal = 16.dp),
        ) {
            SectionTitle(stringResource(R.string.typing))
            ToggleItem(
                title = stringResource(R.string.telex),
                supporting = stringResource(R.string.telex_description),
                icon = Icons.Rounded.Translate,
                checked = settings.typingLanguage == TypingLanguage.Vietnamese,
                index = 0,
                count = 6,
                onCheckedChange = { value ->
                    val language = if (value) TypingLanguage.Vietnamese else TypingLanguage.English
                    viewModel.update { it.copy(typingLanguage = language) }
                },
            )
            ToggleItem(
                title = stringResource(R.string.number_row),
                icon = Icons.Rounded.Pin,
                checked = settings.numberRow,
                index = 1,
                count = 6,
                onCheckedChange = { value -> viewModel.update { it.copy(numberRow = value) } },
            )
            ToggleItem(
                title = stringResource(R.string.auto_capitalize),
                icon = Icons.Rounded.TextFields,
                checked = settings.autoCapitalize,
                index = 2,
                count = 6,
                onCheckedChange = { value -> viewModel.update { it.copy(autoCapitalize = value) } },
            )
            ToggleItem(
                title = stringResource(R.string.key_popup),
                icon = Icons.Rounded.ZoomIn,
                checked = settings.keyPopup,
                index = 3,
                count = 6,
                onCheckedChange = { value -> viewModel.update { it.copy(keyPopup = value) } },
            )
            ToggleItem(
                title = stringResource(R.string.haptics),
                icon = Icons.Rounded.Vibration,
                checked = settings.haptics,
                index = 4,
                count = 6,
                onCheckedChange = { value -> viewModel.update { it.copy(haptics = value) } },
            )
            ToggleItem(
                title = stringResource(R.string.mute_when_silent),
                icon = Icons.AutoMirrored.Rounded.VolumeOff,
                checked = settings.muteWhenSilent,
                index = 5,
                count = 6,
                onCheckedChange = { value -> viewModel.update { it.copy(muteWhenSilent = value) } },
            )
            SectionTitle(stringResource(R.string.application))
            LinkItem(
                title = stringResource(R.string.appearance),
                supporting = stringResource(appearance.themeMode.label),
                icon = Icons.Rounded.Palette,
                index = 0,
                count = 4,
                onClick = onOpenAppearance,
            )
            LinkItem(
                title = stringResource(R.string.keyboard_theme),
                supporting = stringResource(settings.keyboardTheme.label),
                icon = Icons.Rounded.ColorLens,
                index = 1,
                count = 4,
                onClick = onOpenKeyboardTheme,
            )
            LinkItem(
                title = stringResource(R.string.language),
                supporting = currentLocale.localizedDisplayName(),
                icon = Icons.Rounded.Language,
                index = 2,
                count = 4,
                onClick = { showLanguageSheet = true },
            )
            LinkItem(
                title = stringResource(R.string.system_keyboards),
                icon = Icons.Rounded.Keyboard,
                index = 3,
                count = 4,
                onClick = context::openInputMethodSettings,
            )
            SectionTitle(stringResource(R.string.about))
            LinkItem(
                title = stringResource(R.string.credits),
                icon = Icons.Rounded.GraphicEq,
                index = 0,
                count = 2,
                onClick = onOpenCredits,
            )
            LinkItem(
                title = stringResource(R.string.open_source_licenses),
                icon = Icons.Rounded.Code,
                index = 1,
                count = 2,
                onClick = onOpenLicenses,
            )
            Text(
                text = stringResource(R.string.version_value, versionName) +
                    "\n" + stringResource(UiR.string.privacy_note),
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.padding(16.dp),
            )
        }
    }
    if (showLanguageSheet) {
        LanguageSheet(
            localeState = localeState,
            onSelectLanguage = { locale ->
                localeManager.changeLanguage(context, locale)
                showLanguageSheet = false
            },
            onDismiss = { showLanguageSheet = false },
        )
    }
}
