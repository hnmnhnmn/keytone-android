package com.mapdev.keytone.core.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.core.graphics.toColorInt
import coil.compose.AsyncImage
import com.mapdev.keytone.core.model.Board
import com.mapdev.keytone.core.model.SoundBank
import com.mapdev.keytone.core.ui.R

@Composable
fun brandName(board: Board): String =
    if (board.isCustom) stringResource(R.string.my_sounds) else board.brand

@Composable
fun BoardImage(
    board: Board,
    modifier: Modifier = Modifier,
    shape: Shape = MaterialTheme.shapes.large,
    aspectRatio: Float = 560f / 296f,
) {
    AsyncImage(
        model = board.previewUri,
        contentDescription = null,
        contentScale = ContentScale.Crop,
        modifier = modifier
            .fillMaxWidth()
            .aspectRatio(aspectRatio)
            .clip(shape)
            .background(MaterialTheme.colorScheme.surfaceContainerHighest),
    )
}

@Composable
fun SwitchDot(bank: SoundBank, modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .size(18.dp)
            .background(Color(bank.color.toColorInt()), CircleShape),
    )
}
