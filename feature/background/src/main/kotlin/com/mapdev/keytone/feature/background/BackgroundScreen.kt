package com.mapdev.keytone.feature.background

import androidx.annotation.StringRes
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.ui.R as UiR
import com.mapdev.keytone.core.ui.components.ChoiceItem
import com.mapdev.keytone.core.ui.components.SectionTitle
import com.mapdev.keytone.core.ui.components.TabTopBar
import com.mapdev.keytone.core.ui.components.ToggleItem
import com.mapdev.keytone.core.ui.components.VolumeItem
import com.mapdev.keytone.core.ui.components.appTopBarColors
import com.mapdev.keytone.core.ui.components.combinePadding

@Composable
fun BackgroundScreen(
    contentPadding: PaddingValues,
    viewModel: BackgroundViewModel = hiltViewModel(),
) {
    val settings by viewModel.settings.collectAsStateWithLifecycle()
    val choices = listOf<String?>(null) + viewModel.ambience.map { it.id }
    Scaffold(
        topBar = { TabTopBar(stringResource(UiR.string.background)) },
        containerColor = appTopBarColors.containerColor,
    ) { padding ->
        LazyColumn(
            contentPadding = combinePadding(padding, contentPadding),
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 16.dp),
        ) {
            item {
                Text(
                    text = stringResource(R.string.background_description),
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(16.dp),
                )
            }
            item {
                VolumeItem(
                    title = stringResource(UiR.string.volume),
                    value = settings.ambienceVolume,
                    onValueChange = viewModel::setAmbienceVolume,
                    modifier = Modifier.padding(bottom = 8.dp),
                )
            }
            item {
                ToggleItem(
                    title = stringResource(R.string.only_while_typing),
                    supporting = stringResource(R.string.only_while_typing_description),
                    checked = settings.ambienceOnlyTyping,
                    index = 0,
                    count = 1,
                    onCheckedChange = viewModel::setOnlyTyping,
                )
            }
            item { SectionTitle(stringResource(R.string.background_sound)) }
            itemsIndexed(choices) { index, id ->
                ChoiceItem(
                    title = stringResource(ambienceName(id)),
                    isSelected = id == settings.ambienceId,
                    index = index,
                    count = choices.size,
                    onClick = { viewModel.setAmbience(id) },
                )
            }
        }
    }
}

@StringRes
fun ambienceName(id: String?): Int = when (id) {
    null -> R.string.none
    "rain" -> R.string.ambience_rain
    "storm" -> R.string.ambience_storm
    "ocean" -> R.string.ambience_ocean
    "fire" -> R.string.ambience_fire
    "night" -> R.string.ambience_night
    "train" -> R.string.ambience_train
    "vinyl" -> R.string.ambience_vinyl
    "beat" -> R.string.ambience_beat
    "keys" -> R.string.ambience_keys
    "guitar" -> R.string.ambience_guitar
    "pad" -> R.string.ambience_pad
    else -> error("Unknown ambience $id")
}
