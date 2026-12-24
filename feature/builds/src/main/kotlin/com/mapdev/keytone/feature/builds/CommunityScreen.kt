package com.mapdev.keytone.feature.builds

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Build
import androidx.compose.material.icons.rounded.ContentPaste
import androidx.compose.material.icons.rounded.Delete
import androidx.compose.material.icons.rounded.Flag
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Stop
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalClipboard
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.core.graphics.toColorInt
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.model.BuildRecipes
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.NamedBuild
import com.mapdev.keytone.core.model.SoundCatalog
import com.mapdev.keytone.core.ui.R as UiR
import com.mapdev.keytone.core.ui.components.LinkItem
import com.mapdev.keytone.core.ui.components.SectionTitle
import com.mapdev.keytone.core.ui.components.TabTopBar
import com.mapdev.keytone.core.ui.components.appTopBarColors
import com.mapdev.keytone.core.ui.components.combinePadding
import kotlinx.coroutines.launch

@Composable
fun CommunityScreen(
    contentPadding: PaddingValues,
    onNewBuild: () -> Unit,
    onEditSound: (String) -> Unit,
    onOpenBuild: (NamedBuild) -> Unit,
    viewModel: CommunityViewModel = hiltViewModel(),
) {
    val context = LocalContext.current
    val clipboard = LocalClipboard.current
    val scope = rememberCoroutineScope()
    val catalog by viewModel.catalog.collectAsStateWithLifecycle()
    val myBuilds by viewModel.myBuilds.collectAsStateWithLifecycle()
    val builds by viewModel.builds.collectAsStateWithLifecycle()
    val message by viewModel.message.collectAsStateWithLifecycle()
    val playingId by viewModel.playingId.collectAsStateWithLifecycle()
    var hasPasteError by remember { mutableStateOf(false) }

    LaunchedEffect(Unit) { viewModel.refresh() }
    DisposableEffect(Unit) { onDispose { viewModel.stopListening() } }

    @Composable
    fun Card(
        id: String,
        named: NamedBuild,
        onClick: () -> Unit,
        action: @Composable () -> Unit = {},
    ) = BuildCard(
        named = named,
        catalog = catalog,
        isPlaying = playingId == id,
        onListen = { viewModel.toggleListen(id, named.build) },
        onClick = onClick,
        action = action,
    )

    Scaffold(
        topBar = { TabTopBar(stringResource(UiR.string.community)) },
        containerColor = appTopBarColors.containerColor,
    ) { padding ->
        LazyColumn(
            contentPadding = combinePadding(padding, contentPadding),
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 16.dp),
        ) {
            item {
                LinkItem(
                    title = stringResource(R.string.build_title),
                    supporting = stringResource(R.string.build_description),
                    icon = Icons.Rounded.Build,
                    index = 0,
                    count = 2,
                    onClick = onNewBuild,
                )
                LinkItem(
                    title = stringResource(R.string.build_paste),
                    supporting = if (hasPasteError) {
                        stringResource(R.string.build_paste_failed)
                    } else {
                        null
                    },
                    icon = Icons.Rounded.ContentPaste,
                    index = 1,
                    count = 2,
                    onClick = {
                        scope.launch {
                            val clip = clipboard.getClipEntry()?.clipData
                            val text = clip?.takeIf { it.itemCount > 0 }
                                ?.getItemAt(0)?.coerceToText(context)?.toString().orEmpty()
                            val pasted = NamedBuild.parse(text)
                            hasPasteError = pasted == null
                            pasted?.let(onOpenBuild)
                        }
                    },
                )
            }

            if (myBuilds.isNotEmpty()) {
                item { SectionTitle(stringResource(R.string.my_builds)) }
                items(myBuilds, key = { it.id }) { sound ->
                    Card(
                        id = sound.id,
                        named = NamedBuild(sound.name, sound.build ?: KeyboardBuild()),
                        onClick = { onEditSound(sound.id) },
                    )
                }
            }

            item { SectionTitle(stringResource(R.string.build_recipes)) }
            items(BuildRecipes.all, key = { it.name }) { recipe ->
                Card(id = recipe.name, named = recipe, onClick = { onOpenBuild(recipe) })
            }

            item { SectionTitle(stringResource(R.string.community_builds)) }
            item {
                val current = builds
                when {
                    !viewModel.isAvailable -> Note(stringResource(R.string.community_failed))
                    message != null -> Column {
                        Note(stringResource(message ?: R.string.community_failed))
                        TextButton(onClick = viewModel::refresh) {
                            Text(stringResource(R.string.try_again))
                        }
                    }
                    current == null -> LinearProgressIndicator(Modifier.fillMaxWidth())
                    current.isEmpty() -> Note(stringResource(R.string.community_empty))
                }
            }
            items(builds.orEmpty(), key = { it.id }) { shared ->
                Card(
                    id = shared.id,
                    named = shared.named,
                    onClick = { onOpenBuild(shared.named) },
                    action = {
                        if (shared.isMine) {
                            IconButton(onClick = { viewModel.remove(shared) }) {
                                Icon(
                                    Icons.Rounded.Delete,
                                    contentDescription = stringResource(UiR.string.delete),
                                )
                            }
                        } else {
                            IconButton(onClick = { viewModel.report(shared) }) {
                                Icon(
                                    Icons.Rounded.Flag,
                                    contentDescription = stringResource(R.string.build_report),
                                )
                            }
                        }
                    },
                )
            }
        }
    }
}

@Composable
private fun BuildCard(
    named: NamedBuild,
    catalog: SoundCatalog,
    isPlaying: Boolean,
    onListen: () -> Unit,
    onClick: () -> Unit,
    action: @Composable () -> Unit,
) {
    Surface(
        onClick = onClick,
        shape = MaterialTheme.shapes.extraLarge,
        color = MaterialTheme.colorScheme.surfaceContainer,
        modifier = Modifier
            .fillMaxWidth()
            .padding(bottom = 8.dp),
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            modifier = Modifier.padding(12.dp),
        ) {
            BuildArt(
                build = named.build,
                switchColor = switchColor(named.build, catalog),
                modifier = Modifier
                    .width(96.dp)
                    .height(60.dp),
            )
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = named.name,
                    style = MaterialTheme.typography.titleMedium,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
                Text(
                    text = partsSummary(named.build, catalog),
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis,
                )
            }
            action()
            IconButton(onClick = onListen) {
                Icon(
                    if (isPlaying) Icons.Rounded.Stop else Icons.Rounded.PlayArrow,
                    contentDescription = stringResource(
                        if (isPlaying) UiR.string.stop else UiR.string.listen,
                    ),
                    tint = MaterialTheme.colorScheme.primary,
                )
            }
        }
    }
}

fun switchColor(build: KeyboardBuild, catalog: SoundCatalog): Color =
    catalog.banks[build.switchId]?.let { Color(it.color.toColorInt()) } ?: Color.Gray

@Composable
private fun Note(text: String) {
    Text(
        text = text,
        style = MaterialTheme.typography.bodyMedium,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        modifier = Modifier.padding(horizontal = 16.dp),
    )
}
