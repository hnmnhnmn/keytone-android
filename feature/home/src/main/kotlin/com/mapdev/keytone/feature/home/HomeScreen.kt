package com.mapdev.keytone.feature.home

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.VolumeUp
import androidx.compose.material.icons.rounded.KeyboardDoubleArrowUp
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.model.AppSettings
import com.mapdev.keytone.core.model.Board
import com.mapdev.keytone.core.model.SoundCatalog
import com.mapdev.keytone.core.ui.R as UiR
import com.mapdev.keytone.core.ui.components.BoardImage
import com.mapdev.keytone.core.ui.components.BoardPictureMaxWidth
import com.mapdev.keytone.core.ui.components.SectionTitle
import com.mapdev.keytone.core.ui.components.SetupSteps
import com.mapdev.keytone.core.ui.components.SwitchDot
import com.mapdev.keytone.core.ui.components.TabTopBar
import com.mapdev.keytone.core.ui.components.ToggleItem
import com.mapdev.keytone.core.ui.components.TryField
import com.mapdev.keytone.core.ui.components.VolumeItem
import com.mapdev.keytone.core.ui.components.appTopBarColors
import com.mapdev.keytone.core.ui.components.brandName
import com.mapdev.keytone.core.ui.components.combinePadding
import com.mapdev.keytone.core.ui.components.rememberImeStatus
import com.mapdev.keytone.core.ui.components.rememberIsRingerSilent

@Composable
fun HomeScreen(
    contentPadding: PaddingValues,
    onBrowse: () -> Unit,
    viewModel: HomeViewModel = hiltViewModel(),
) {
    val settings by viewModel.settings.collectAsStateWithLifecycle()
    val status = rememberImeStatus()
    val isRingerSilent = rememberIsRingerSilent()
    val catalog by viewModel.catalog.collectAsStateWithLifecycle()
    val board = catalog.board(settings.boardId)
    Scaffold(
        topBar = { TabTopBar(stringResource(UiR.string.app_name)) },
        containerColor = appTopBarColors.containerColor,
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .imePadding()
                .verticalScroll(rememberScrollState())
                .padding(combinePadding(padding, contentPadding))
                .padding(horizontal = 16.dp),
        ) {
            if (!status.isReady) {
                SectionTitle(stringResource(R.string.setup))
                SetupSteps(status = status)
            }
            SectionTitle(stringResource(R.string.current_keyboard))
            CurrentBoardCard(
                board = board,
                catalog = catalog,
                settings = settings,
                onSelectBank = { viewModel.selectBoard(board, it) },
                onBrowse = onBrowse,
            )
            if (status.isReady) {
                SectionTitle(stringResource(R.string.try_typing))
                TryField()
            }
            SectionTitle(stringResource(R.string.sound))
            ToggleItem(
                title = stringResource(R.string.typing_sounds),
                supporting = stringResource(R.string.muted_by_phone)
                    .takeIf { settings.soundEnabled && settings.muteWhenSilent && isRingerSilent },
                icon = Icons.AutoMirrored.Rounded.VolumeUp,
                checked = settings.soundEnabled,
                index = 0,
                count = 2,
                onCheckedChange = viewModel::setSoundEnabled,
            )
            ToggleItem(
                title = stringResource(R.string.release_sounds),
                icon = Icons.Rounded.KeyboardDoubleArrowUp,
                checked = settings.releaseSounds,
                index = 1,
                count = 2,
                onCheckedChange = viewModel::setReleaseSounds,
            )
            VolumeItem(
                title = stringResource(UiR.string.volume),
                value = settings.volume,
                onValueChange = viewModel::setVolume,
                modifier = Modifier.padding(vertical = 8.dp),
            )
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun CurrentBoardCard(
    board: Board,
    catalog: SoundCatalog,
    settings: AppSettings,
    onSelectBank: (String) -> Unit,
    onBrowse: () -> Unit,
) {
    Surface(
        shape = MaterialTheme.shapes.extraLarge,
        color = MaterialTheme.colorScheme.surfaceContainer,
        modifier = Modifier.fillMaxWidth(),
    ) {
        Column(
            verticalArrangement = Arrangement.spacedBy(12.dp),
            modifier = Modifier.padding(12.dp),
        ) {
            BoardImage(
                board = board,
                modifier = Modifier
                    .align(Alignment.CenterHorizontally)
                    .widthIn(max = BoardPictureMaxWidth),
            )
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                modifier = Modifier.padding(horizontal = 4.dp),
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = brandName(board),
                        style = MaterialTheme.typography.labelLarge,
                        color = MaterialTheme.colorScheme.primary,
                    )
                    Text(text = board.name, style = MaterialTheme.typography.titleLarge)
                }
                FilledTonalButton(onClick = onBrowse) { Text(stringResource(R.string.change)) }
            }
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier
                    .padding(horizontal = 4.dp)
                    .selectableGroup(),
            ) {
                board.banks.forEach { id ->
                    val bank = catalog.banks.getValue(id)
                    FilterChip(
                        selected = id == settings.bankId,
                        onClick = { onSelectBank(id) },
                        label = { Text(bank.name) },
                        leadingIcon = { SwitchDot(bank) },
                    )
                }
            }
        }
    }
}
