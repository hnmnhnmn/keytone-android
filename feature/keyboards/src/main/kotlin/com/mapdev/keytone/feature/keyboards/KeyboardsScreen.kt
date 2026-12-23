package com.mapdev.keytone.feature.keyboards

import androidx.compose.animation.Crossfade
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Mic
import androidx.compose.material.icons.rounded.ViewDay
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExperimentalMaterial3ExpressiveApi
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.pluralStringResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.model.AppSettings
import com.mapdev.keytone.core.model.Board
import com.mapdev.keytone.core.model.SoundCatalog
import com.mapdev.keytone.core.ui.R as UiR
import com.mapdev.keytone.core.ui.components.BoardImage
import com.mapdev.keytone.core.ui.components.ChoiceItem
import com.mapdev.keytone.core.ui.components.LinkItem
import com.mapdev.keytone.core.ui.components.SearchBar
import com.mapdev.keytone.core.ui.components.SoundNameField
import com.mapdev.keytone.core.ui.components.SwitchDot
import com.mapdev.keytone.core.ui.components.TabTopBar
import com.mapdev.keytone.core.ui.components.appTopBarColors
import com.mapdev.keytone.core.ui.components.brandName
import com.mapdev.keytone.core.ui.components.combinePadding
import com.mapdev.keytone.core.ui.components.pressScale

@Composable
fun KeyboardsScreen(
    contentPadding: PaddingValues,
    onRecord: () -> Unit,
    feed: @Composable (onShowGrid: () -> Unit) -> Unit,
    viewModel: KeyboardsViewModel = hiltViewModel(),
) {
    val settings by viewModel.settings.collectAsStateWithLifecycle()
    Crossfade(targetState = settings.keyboardGrid, label = "KeyboardLayout") { isGrid ->
        if (isGrid) {
            KeyboardGrid(
                viewModel = viewModel,
                contentPadding = contentPadding,
                onRecord = onRecord,
                onShowFeed = { viewModel.setGrid(false) },
            )
        } else {
            feed { viewModel.setGrid(true) }
        }
    }
}

@Composable
private fun KeyboardGrid(
    viewModel: KeyboardsViewModel,
    contentPadding: PaddingValues,
    onRecord: () -> Unit,
    onShowFeed: () -> Unit,
) {
    val catalog by viewModel.catalog.collectAsStateWithLifecycle()
    val settings by viewModel.settings.collectAsStateWithLifecycle()
    var query by rememberSaveable { mutableStateOf("") }
    var openBoardId by rememberSaveable { mutableStateOf<String?>(null) }
    val boards = remember(query, catalog) { catalog.search(query) }
    Scaffold(
        topBar = {
            TabTopBar(stringResource(UiR.string.keyboards)) {
                IconButton(onClick = onShowFeed) {
                    Icon(Icons.Rounded.ViewDay, stringResource(R.string.show_feed))
                }
            }
        },
        containerColor = appTopBarColors.containerColor,
    ) { padding ->
        val insets = combinePadding(padding, contentPadding)
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(top = insets.calculateTopPadding())
                .imePadding(),
        ) {
            SearchBar(
                query = query,
                onQueryChange = { query = it },
                placeholder = stringResource(R.string.search_keyboards),
                modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp),
            )
            LazyVerticalGrid(
                columns = GridCells.Adaptive(160.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp),
                contentPadding = PaddingValues(
                    start = 16.dp,
                    top = 8.dp,
                    end = 16.dp,
                    bottom = insets.calculateBottomPadding(),
                ),
                modifier = Modifier.fillMaxSize(),
            ) {
                if (query.isBlank()) {
                    item(span = { GridItemSpan(maxLineSpan) }) {
                        LinkItem(
                            title = stringResource(UiR.string.record_title),
                            supporting = stringResource(R.string.record_summary),
                            icon = Icons.Rounded.Mic,
                            index = 0,
                            count = 1,
                            onClick = onRecord,
                        )
                    }
                }
                items(boards, key = Board::id) { board ->
                    BoardCard(
                        board = board,
                        isSelected = board.id == settings.boardId,
                        onClick = {
                            openBoardId = board.id
                            viewModel.previewBoard(board)
                        },
                    )
                }
                if (boards.isEmpty()) {
                    item(span = { GridItemSpan(maxLineSpan) }) {
                        Text(
                            text = stringResource(R.string.no_keyboards),
                            style = MaterialTheme.typography.bodyLarge,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                            textAlign = TextAlign.Center,
                            modifier = Modifier.padding(32.dp),
                        )
                    }
                }
            }
        }
    }
    openBoardId?.let { id ->
        val board = catalog.board(id)
        BoardSheet(
            board = board,
            catalog = catalog,
            settings = settings,
            onSelectBank = { viewModel.selectBoard(board, it) },
            onRename = { viewModel.renameSound(id, it) },
            onDelete = {
                openBoardId = null
                viewModel.stopPreview()
                viewModel.deleteSound(id)
            },
            onDismiss = {
                openBoardId = null
                viewModel.stopPreview()
            },
        )
    }
}

@OptIn(ExperimentalMaterial3ExpressiveApi::class)
@Composable
private fun BoardCard(
    board: Board,
    isSelected: Boolean,
    onClick: () -> Unit,
) {
    val colors = MaterialTheme.colorScheme
    val interactionSource = remember { MutableInteractionSource() }
    Surface(
        onClick = onClick,
        interactionSource = interactionSource,
        shape = MaterialTheme.shapes.largeIncreased,
        color = if (isSelected) colors.primaryContainer else colors.surfaceContainer,
        contentColor = if (isSelected) colors.onPrimaryContainer else colors.onSurface,
        modifier = Modifier
            .pressScale(interactionSource)
            .semantics { selected = isSelected },
    ) {
        Column(modifier = Modifier.padding(8.dp)) {
            BoardImage(board = board)
            Column(modifier = Modifier.padding(horizontal = 4.dp, vertical = 8.dp)) {
                Text(
                    text = brandName(board),
                    style = MaterialTheme.typography.labelMedium,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
                Text(
                    text = board.name,
                    style = MaterialTheme.typography.titleSmall,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
                Text(
                    text = pluralStringResource(
                        R.plurals.switch_count,
                        board.banks.size,
                        board.banks.size,
                    ),
                    style = MaterialTheme.typography.bodySmall,
                )
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun BoardSheet(
    board: Board,
    catalog: SoundCatalog,
    settings: AppSettings,
    onSelectBank: (String) -> Unit,
    onRename: (String) -> Unit,
    onDelete: () -> Unit,
    onDismiss: () -> Unit,
) {
    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true),
        containerColor = MaterialTheme.colorScheme.surfaceContainerLow,
    ) {
        LazyColumn(
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, bottom = 24.dp),
            modifier = Modifier.fillMaxWidth(),
        ) {
            item {
                BoardImage(board = board, shape = MaterialTheme.shapes.extraLarge)
                Column(modifier = Modifier.padding(horizontal = 8.dp, vertical = 16.dp)) {
                    Text(
                        text = "${board.brand} ${board.name}".trim(),
                        style = MaterialTheme.typography.headlineSmall,
                    )
                    Text(
                        text = if (board.isCustom) brandName(board) else "${board.color} · ${board.size}",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                }
            }
            itemsIndexed(board.banks) { index, id ->
                val bank = catalog.banks.getValue(id)
                ChoiceItem(
                    title = bank.name,
                    supporting = listOf(bank.type, bank.credit)
                        .filter(String::isNotBlank)
                        .joinToString("\n")
                        .ifEmpty { null },
                    isSelected = board.id == settings.boardId && id == settings.bankId,
                    index = index,
                    count = board.banks.size,
                    onClick = { onSelectBank(id) },
                    leading = { SwitchDot(bank) },
                )
            }
            if (board.isCustom) {
                item { CustomSoundActions(board.name, onRename, onDelete) }
            }
        }
    }
}

@Composable
private fun CustomSoundActions(
    name: String,
    onRename: (String) -> Unit,
    onDelete: () -> Unit,
) {
    var isRenaming by rememberSaveable { mutableStateOf(false) }
    var isDeleting by rememberSaveable { mutableStateOf(false) }
    Row(
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        modifier = Modifier.padding(top = 12.dp),
    ) {
        FilledTonalButton(onClick = { isRenaming = true }) {
            Text(stringResource(R.string.rename))
        }
        TextButton(
            onClick = { isDeleting = true },
            colors = ButtonDefaults.textButtonColors(
                contentColor = MaterialTheme.colorScheme.error,
            ),
        ) {
            Text(stringResource(UiR.string.delete))
        }
    }
    if (isRenaming) {
        var draft by rememberSaveable { mutableStateOf(name) }
        AlertDialog(
            onDismissRequest = { isRenaming = false },
            title = { Text(stringResource(R.string.rename)) },
            text = { SoundNameField(value = draft, onValueChange = { draft = it }) },
            confirmButton = {
                TextButton(
                    enabled = draft.isNotBlank(),
                    onClick = {
                        isRenaming = false
                        onRename(draft.trim())
                    },
                ) {
                    Text(stringResource(R.string.save))
                }
            },
            dismissButton = {
                TextButton(onClick = { isRenaming = false }) {
                    Text(stringResource(R.string.cancel))
                }
            },
        )
    }
    if (isDeleting) {
        AlertDialog(
            onDismissRequest = { isDeleting = false },
            title = { Text(stringResource(R.string.delete_sound_title, name)) },
            text = { Text(stringResource(R.string.delete_sound_description)) },
            confirmButton = {
                TextButton(
                    onClick = {
                        isDeleting = false
                        onDelete()
                    },
                ) {
                    Text(stringResource(UiR.string.delete))
                }
            },
            dismissButton = {
                TextButton(onClick = { isDeleting = false }) {
                    Text(stringResource(R.string.cancel))
                }
            },
        )
    }
}
