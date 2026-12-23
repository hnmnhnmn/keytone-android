package com.mapdev.keytone.feature.record

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.provider.Settings
import androidx.activity.compose.LocalActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.Keyboard
import androidx.compose.material.icons.rounded.PhoneAndroid
import androidx.compose.material3.Button
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.pluralStringResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.audio.KeyRecorder
import com.mapdev.keytone.core.audio.RecordingProgress
import com.mapdev.keytone.core.model.Board
import com.mapdev.keytone.core.model.SoundCatalog
import com.mapdev.keytone.core.ui.R as UiR
import com.mapdev.keytone.core.ui.components.BoardImage
import com.mapdev.keytone.core.ui.components.DetailScaffold
import com.mapdev.keytone.core.ui.components.FeatureRow
import com.mapdev.keytone.core.ui.components.SoundNameField

@Composable
fun RecordScreen(
    onBack: () -> Unit,
    viewModel: RecordViewModel = hiltViewModel(),
) {
    val context = LocalContext.current
    val activity = LocalActivity.current
    val state by viewModel.state.collectAsStateWithLifecycle()
    val catalog by viewModel.catalog.collectAsStateWithLifecycle()
    val isPlaying by viewModel.isPlaying.collectAsStateWithLifecycle()
    var isDenied by rememberSaveable { mutableStateOf(false) }
    val permission = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission(),
    ) { isGranted ->
        isDenied = !isGranted
        if (isGranted) viewModel.start()
    }
    val record = {
        val status = ContextCompat.checkSelfPermission(context, Manifest.permission.RECORD_AUDIO)
        if (status == PackageManager.PERMISSION_GRANTED) {
            isDenied = false
            viewModel.start()
        } else {
            permission.launch(Manifest.permission.RECORD_AUDIO)
        }
    }

    LifecycleEventEffect(Lifecycle.Event.ON_STOP) { viewModel.finish() }
    DisposableEffect(Unit) {
        onDispose { if (activity?.isChangingConfigurations != true) viewModel.reset() }
    }

    DetailScaffold(title = stringResource(UiR.string.record_title), onBack = onBack) { padding ->
        Column(
            verticalArrangement = Arrangement.spacedBy(16.dp),
            modifier = Modifier
                .fillMaxSize()
                .imePadding()
                .verticalScroll(rememberScrollState())
                .padding(padding)
                .padding(horizontal = 16.dp, vertical = 8.dp),
        ) {
            when (val current = state) {
                is RecordState.Idle -> Instructions(
                    message = if (isDenied) R.string.record_denied else current.message,
                    isDenied = isDenied,
                    onRecord = record,
                )
                is RecordState.Recording -> Listening(current.progress, viewModel::finish)
                is RecordState.Review -> Review(
                    review = current,
                    catalog = catalog,
                    isPlaying = isPlaying,
                    onTogglePlay = viewModel::togglePlay,
                    onRecordAgain = record,
                    onSave = { name, board -> viewModel.save(name, board, onBack) },
                )
            }
        }
    }
}

@Composable
private fun Instructions(
    message: Int?,
    isDenied: Boolean,
    onRecord: () -> Unit,
) {
    val context = LocalContext.current
    Panel {
        FeatureRow(Icons.Rounded.PhoneAndroid, stringResource(R.string.record_step_place))
        FeatureRow(Icons.Rounded.Keyboard, stringResource(R.string.record_step_tap))
        FeatureRow(Icons.Rounded.AutoAwesome, stringResource(R.string.record_step_result))
    }
    if (message != null) ErrorText(message)
    Button(onClick = onRecord, modifier = Modifier.fillMaxWidth()) {
        Text(stringResource(R.string.record_start))
    }
    if (isDenied) {
        TextButton(
            onClick = {
                context.startActivity(
                    Intent(
                        Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                        Uri.fromParts("package", context.packageName, null),
                    ),
                )
            },
            modifier = Modifier.fillMaxWidth(),
        ) {
            Text(stringResource(R.string.open_settings))
        }
    }
    Text(
        text = stringResource(R.string.record_privacy),
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        textAlign = TextAlign.Center,
        modifier = Modifier.fillMaxWidth(),
    )
}

@Composable
private fun Listening(
    progress: RecordingProgress,
    onFinish: () -> Unit,
) {
    Panel {
        Text(
            text = stringResource(R.string.record_listening),
            style = MaterialTheme.typography.bodyLarge,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth(),
        )
        LevelBars(progress.levels)
        PressCount(progress.presses)
        LinearProgressIndicator(
            progress = { progress.fraction },
            modifier = Modifier.fillMaxWidth(),
        )
    }
    Button(onClick = onFinish, modifier = Modifier.fillMaxWidth()) {
        Text(stringResource(R.string.record_finish))
    }
}

@Composable
private fun Review(
    review: RecordState.Review,
    catalog: SoundCatalog,
    isPlaying: Boolean,
    onTogglePlay: () -> Unit,
    onRecordAgain: () -> Unit,
    onSave: (String, Board) -> Unit,
) {
    val pictures = remember(catalog) { catalog.boards.filterNot(Board::isCustom) }
    val customCount = catalog.boards.size - pictures.size
    val defaultName = stringResource(R.string.record_default_name, customCount + 1)
    var name by rememberSaveable { mutableStateOf(defaultName) }
    var pictureId by rememberSaveable { mutableStateOf(pictures.first().id) }
    Panel {
        Text(
            text = stringResource(R.string.record_ready),
            style = MaterialTheme.typography.bodyLarge,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth(),
        )
        PressCount(review.presses)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            FilledTonalButton(onClick = onTogglePlay, modifier = Modifier.weight(1f)) {
                Text(stringResource(if (isPlaying) UiR.string.stop else UiR.string.listen))
            }
            OutlinedButton(onClick = onRecordAgain, modifier = Modifier.weight(1f)) {
                Text(stringResource(R.string.record_again))
            }
        }
    }
    SoundNameField(value = name, onValueChange = { name = it })
    Text(
        text = stringResource(R.string.record_picture),
        style = MaterialTheme.typography.titleSmall,
        color = MaterialTheme.colorScheme.primary,
    )
    LazyRow(
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        modifier = Modifier.selectableGroup(),
    ) {
        items(pictures, key = Board::id) { board ->
            PictureOption(
                board = board,
                isSelected = board.id == pictureId,
                onClick = { pictureId = board.id },
            )
        }
    }
    if (review.message != null) ErrorText(review.message)
    Button(
        onClick = { onSave(name.trim(), catalog.board(pictureId)) },
        enabled = name.isNotBlank() && !review.isSaving,
        modifier = Modifier.fillMaxWidth(),
    ) {
        Text(stringResource(R.string.record_save))
    }
}

@Composable
private fun PictureOption(
    board: Board,
    isSelected: Boolean,
    onClick: () -> Unit,
) {
    val colors = MaterialTheme.colorScheme
    val label = "${board.brand} ${board.name}"
    Surface(
        shape = MaterialTheme.shapes.large,
        color = if (isSelected) colors.primary else colors.surfaceContainer,
        modifier = Modifier
            .width(160.dp)
            .selectable(selected = isSelected, role = Role.RadioButton, onClick = onClick)
            .semantics { contentDescription = label },
    ) {
        BoardImage(
            board = board,
            shape = MaterialTheme.shapes.medium,
            modifier = Modifier.padding(4.dp),
        )
    }
}

@Composable
private fun Panel(content: @Composable ColumnScope.() -> Unit) {
    Surface(
        shape = MaterialTheme.shapes.extraLarge,
        color = MaterialTheme.colorScheme.surfaceContainer,
        modifier = Modifier.fillMaxWidth(),
    ) {
        Column(
            verticalArrangement = Arrangement.spacedBy(20.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            modifier = Modifier.padding(20.dp),
            content = content,
        )
    }
}

@Composable
private fun PressCount(count: Int) {
    Text(
        text = pluralStringResource(R.plurals.press_count, count, count),
        style = MaterialTheme.typography.headlineMedium,
        color = MaterialTheme.colorScheme.primary,
        textAlign = TextAlign.Center,
        modifier = Modifier
            .fillMaxWidth()
            .semantics { liveRegion = LiveRegionMode.Polite },
    )
}

@Composable
private fun ErrorText(message: Int) {
    Text(
        text = stringResource(message),
        style = MaterialTheme.typography.bodyMedium,
        color = MaterialTheme.colorScheme.error,
        textAlign = TextAlign.Center,
        modifier = Modifier
            .fillMaxWidth()
            .semantics { liveRegion = LiveRegionMode.Polite },
    )
}

@Composable
private fun LevelBars(levels: List<Float>) {
    val color = MaterialTheme.colorScheme.primary
    Canvas(
        modifier = Modifier
            .fillMaxWidth()
            .height(96.dp),
    ) {
        val step = size.width / KeyRecorder.LevelCount
        val barWidth = step * 0.6f
        val first = KeyRecorder.LevelCount - levels.size
        levels.forEachIndexed { index, level ->
            val length = (size.height * level.coerceIn(0f, 1f)).coerceAtLeast(barWidth)
            val x = (first + index + 0.5f) * step
            drawLine(
                color = color,
                start = Offset(x, (size.height - length + barWidth) / 2),
                end = Offset(x, (size.height + length - barWidth) / 2),
                strokeWidth = barWidth,
                cap = StrokeCap.Round,
            )
        }
    }
}
