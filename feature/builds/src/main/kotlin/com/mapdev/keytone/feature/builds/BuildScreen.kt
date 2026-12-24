package com.mapdev.keytone.feature.builds

import android.content.Intent
import androidx.activity.compose.LocalActivity
import androidx.annotation.StringRes
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.audio.SoundCharacter
import com.mapdev.keytone.core.build3d.BuildPhoto
import com.mapdev.keytone.core.build3d.BuildPhotos
import com.mapdev.keytone.core.build3d.BuildStage
import com.mapdev.keytone.core.build3d.BuildStageView
import com.mapdev.keytone.core.model.NamedBuild
import com.mapdev.keytone.core.ui.R as UiR
import com.mapdev.keytone.core.ui.components.DetailScaffold
import com.mapdev.keytone.core.ui.components.SoundNameField
import com.mapdev.keytone.core.ui.components.bouncySpring
import com.mapdev.keytone.core.ui.components.isShortWindow
import kotlin.math.roundToInt
import kotlinx.coroutines.delay

private const val StepMs = 240L
private const val AssemblySteps = 7

@Composable
fun BuildScreen(
    soundId: String?,
    code: String?,
    name: String,
    onBack: () -> Unit,
    viewModel: BuildViewModel = hiltViewModel(),
) {
    val activity = LocalActivity.current
    val state by viewModel.state.collectAsStateWithLifecycle()
    val catalog by viewModel.catalog.collectAsStateWithLifecycle()
    val isPlaying by viewModel.isPlaying.collectAsStateWithLifecycle()
    val defaultName = stringResource(R.string.build_default_name)

    LaunchedEffect(soundId, code, name) { viewModel.open(soundId, code, name, defaultName) }
    LaunchedEffect(viewModel) { viewModel.strokes.collect(viewModel.stage::play) }
    DisposableEffect(viewModel) {
        viewModel.stage.onTap = viewModel::tap
        onDispose { viewModel.stage.onTap = {} }
    }
    LifecycleEventEffect(Lifecycle.Event.ON_STOP) { viewModel.stop() }
    DisposableEffect(soundId, code, name) {
        onDispose { if (activity?.isChangingConfigurations != true) viewModel.close(soundId, code, name) }
    }

    DetailScaffold(title = stringResource(R.string.build_title), onBack = onBack) { padding ->
        val current = state ?: return@DetailScaffold
        val art: @Composable () -> Unit = {
            AssemblyPanel(
                stage = viewModel.stage,
                photos = viewModel.photos,
                state = current,
                isPlaying = isPlaying,
                onToggleListen = viewModel::toggleListen,
                onAssemble = viewModel::playAssembly,
            )
        }
        val isShort = isShortWindow()
        var section by rememberSaveable { mutableStateOf(BuildSection.Switch) }
        Column(
            modifier = Modifier
                .fillMaxSize()
                .imePadding()
                .padding(padding)
                .padding(horizontal = 16.dp),
        ) {
            if (!isShort) {
                art()
                SectionTabs(section, onSelect = { section = it })
            }
            Column(
                verticalArrangement = Arrangement.spacedBy(12.dp),
                modifier = Modifier
                    .weight(1f)
                    .verticalScroll(key(section) { rememberScrollState() })
                    .padding(vertical = 12.dp),
            ) {
                if (isShort) {
                    art()
                    SectionTabs(section, onSelect = { section = it })
                }
                BuildOptions(section, current, catalog, viewModel::setBuild)
                Finish(
                    state = current,
                    canPublish = viewModel.canPublish,
                    onNameChange = viewModel::setName,
                    onSave = { viewModel.save(onBack) },
                    onPublish = viewModel::publish,
                )
            }
        }
    }
}

@Composable
private fun AssemblyPanel(
    stage: BuildStage,
    photos: BuildPhotos,
    state: BuildState,
    isPlaying: Boolean,
    onToggleListen: () -> Unit,
    onAssemble: (Int, Long) -> Unit,
) {
    val haptics = LocalHapticFeedback.current
    var isApart by rememberSaveable { mutableStateOf(false) }
    var shownApart by remember { mutableStateOf(isApart) }

    LaunchedEffect(isApart) {
        if (shownApart == isApart) return@LaunchedEffect
        shownApart = isApart
        if (isApart) return@LaunchedEffect
        repeat(AssemblySteps) {
            delay(StepMs)
            haptics.performHapticFeedback(HapticFeedbackType.SegmentTick)
        }
    }

    Panel {
        Box {
            BuildStageView(
                stage = stage,
                build = state.build,
                isApart = isApart,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(230.dp),
            ) {
                BuildPhoto(photos, state.build, canTake = false)
            }
            if (stage.isShown && !stage.isTouched) {
                Text(
                    text = stringResource(R.string.spin_hint),
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    textAlign = TextAlign.Center,
                    modifier = Modifier
                        .align(Alignment.TopCenter)
                        .fillMaxWidth(),
                )
            }
        }
        CharacterMeter(state.character)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            FilledTonalButton(onClick = onToggleListen, modifier = Modifier.weight(1f)) {
                Text(stringResource(if (isPlaying) UiR.string.stop else UiR.string.listen))
            }
            OutlinedButton(
                onClick = {
                    isApart = !isApart
                    if (!isApart) onAssemble(AssemblySteps, StepMs)
                },
                modifier = Modifier.weight(1f),
            ) {
                Text(stringResource(if (isApart) R.string.assemble else R.string.take_apart))
            }
        }
    }
}

@Composable
private fun CharacterMeter(character: SoundCharacter?) {
    val brightness by animateFloatAsState(
        targetValue = character?.brightness ?: 0.5f,
        animationSpec = bouncySpring(),
        label = "Brightness",
    )
    val colors = MaterialTheme.colorScheme
    val description = character?.let {
        stringResource(R.string.sound_character, it.centerHz.roundToInt(), it.decayMs.roundToInt())
    }.orEmpty()
    Column(
        verticalArrangement = Arrangement.spacedBy(6.dp),
        modifier = Modifier.clearAndSetSemantics { contentDescription = description },
    ) {
        Row {
            Text(
                text = stringResource(R.string.thock),
                style = MaterialTheme.typography.labelLarge,
                modifier = Modifier.weight(1f),
            )
            Text(
                text = stringResource(R.string.clack),
                style = MaterialTheme.typography.labelLarge,
            )
        }
        BoxWithConstraints(Modifier.fillMaxWidth()) {
            val track = maxWidth - 20.dp
            Surface(
                shape = CircleShape,
                color = colors.surfaceContainerHighest,
                modifier = Modifier
                    .padding(vertical = 6.dp)
                    .fillMaxWidth()
                    .height(8.dp),
            ) {
                Spacer(
                    Modifier.background(
                        Brush.horizontalGradient(listOf(colors.tertiary, colors.primary)),
                    ),
                )
            }
            Surface(
                shape = CircleShape,
                color = colors.primary,
                modifier = Modifier
                    .offset(x = track * brightness.coerceIn(0f, 1f))
                    .size(20.dp),
            ) {}
        }
        Text(
            text = description,
            style = MaterialTheme.typography.bodySmall,
            color = colors.onSurfaceVariant,
        )
    }
}

@Composable
private fun Finish(
    state: BuildState,
    canPublish: Boolean,
    onNameChange: (String) -> Unit,
    onSave: () -> Unit,
    onPublish: () -> Unit,
) {
    val context = LocalContext.current
    var isConfirming by rememberSaveable { mutableStateOf(false) }
    val hasName = state.name.isNotBlank()
    val named = NamedBuild(state.name.trim(), state.build)
    val shareText = stringResource(R.string.build_share_text, named.name, named.toLink())

    SoundNameField(value = state.name, onValueChange = onNameChange)
    if (state.hasSaveError) StatusText(R.string.build_save_failed, isError = true)
    Button(
        onClick = onSave,
        enabled = hasName && !state.isSaving,
        modifier = Modifier.fillMaxWidth(),
    ) {
        Text(stringResource(R.string.build_save))
    }
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        OutlinedButton(
            onClick = {
                val send = Intent(Intent.ACTION_SEND)
                    .setType("text/plain")
                    .putExtra(Intent.EXTRA_TEXT, shareText)
                context.startActivity(Intent.createChooser(send, null))
            },
            enabled = hasName,
            modifier = Modifier.weight(1f),
        ) {
            Text(stringResource(R.string.build_share))
        }
        if (canPublish) {
            OutlinedButton(
                onClick = { isConfirming = true },
                enabled = hasName &&
                    state.publish != PublishState.Sending && state.publish != PublishState.Sent,
                modifier = Modifier.weight(1f),
            ) {
                Text(stringResource(R.string.build_publish))
            }
        }
    }
    when (state.publish) {
        PublishState.Sent -> StatusText(R.string.build_published)
        PublishState.Failed -> StatusText(R.string.build_publish_failed, isError = true)
        else -> Unit
    }
    StatusText(R.string.build_model_note)

    if (isConfirming) {
        AlertDialog(
            onDismissRequest = { isConfirming = false },
            title = { Text(stringResource(R.string.build_publish)) },
            text = { Text(stringResource(R.string.build_publish_note)) },
            confirmButton = {
                TextButton(
                    onClick = {
                        isConfirming = false
                        onPublish()
                    },
                ) {
                    Text(stringResource(R.string.build_publish))
                }
            },
            dismissButton = {
                TextButton(onClick = { isConfirming = false }) {
                    Text(stringResource(android.R.string.cancel))
                }
            },
        )
    }
}

@Composable
private fun StatusText(@StringRes text: Int, isError: Boolean = false) {
    val colors = MaterialTheme.colorScheme
    Text(
        text = stringResource(text),
        style = MaterialTheme.typography.bodySmall,
        color = if (isError) colors.error else colors.onSurfaceVariant,
        modifier = Modifier.semantics { liveRegion = LiveRegionMode.Polite },
    )
}

@Composable
internal fun Panel(content: @Composable ColumnScope.() -> Unit) {
    Surface(
        shape = MaterialTheme.shapes.extraLarge,
        color = MaterialTheme.colorScheme.surfaceContainer,
        modifier = Modifier.fillMaxWidth(),
    ) {
        Column(
            verticalArrangement = Arrangement.spacedBy(8.dp),
            modifier = Modifier.padding(16.dp),
            content = content,
        )
    }
}
