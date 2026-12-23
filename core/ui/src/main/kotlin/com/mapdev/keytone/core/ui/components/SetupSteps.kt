package com.mapdev.keytone.core.ui.components

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material3.Button
import androidx.compose.material3.ExperimentalMaterial3ExpressiveApi
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import com.mapdev.keytone.core.ui.R

@Composable
fun SetupSteps(status: ImeStatus, modifier: Modifier = Modifier) {
    val context = LocalContext.current
    Column(
        verticalArrangement = Arrangement.spacedBy(8.dp),
        modifier = modifier,
    ) {
        SetupStep(
            title = stringResource(R.string.setup_enable),
            description = stringResource(R.string.setup_enable_description),
            action = stringResource(R.string.setup_enable_action),
            isDone = status.isEnabled,
            isAvailable = true,
            onClick = context::openInputMethodSettings,
        )
        SetupStep(
            title = stringResource(R.string.setup_select),
            description = stringResource(R.string.setup_select_description),
            action = stringResource(R.string.setup_select_action),
            isDone = status.isSelected,
            isAvailable = status.isEnabled,
            onClick = context::showInputMethodPicker,
        )
    }
}

@OptIn(ExperimentalMaterial3ExpressiveApi::class)
@Composable
private fun SetupStep(
    title: String,
    description: String,
    action: String,
    isDone: Boolean,
    isAvailable: Boolean,
    onClick: () -> Unit,
) {
    Surface(
        shape = MaterialTheme.shapes.largeIncreased,
        color = MaterialTheme.colorScheme.surfaceContainer,
        modifier = Modifier.fillMaxWidth(),
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            modifier = Modifier.padding(16.dp),
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(text = title, style = MaterialTheme.typography.titleMedium)
                Text(
                    text = description,
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
            }
            if (isDone) {
                Icon(
                    Icons.Rounded.CheckCircle,
                    contentDescription = stringResource(R.string.done),
                    tint = MaterialTheme.colorScheme.primary,
                )
            } else {
                Button(onClick = onClick, enabled = isAvailable) { Text(action) }
            }
        }
    }
}
