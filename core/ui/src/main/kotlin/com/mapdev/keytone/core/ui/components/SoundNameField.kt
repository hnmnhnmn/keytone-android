package com.mapdev.keytone.core.ui.components

import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import com.mapdev.keytone.core.ui.R

private const val MaxNameLength = 40

@Composable
fun SoundNameField(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
) {
    OutlinedTextField(
        value = value,
        onValueChange = { onValueChange(it.take(MaxNameLength)) },
        label = { Text(stringResource(R.string.sound_name)) },
        singleLine = true,
        modifier = modifier.fillMaxWidth(),
    )
}
