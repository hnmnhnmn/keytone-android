package com.mapdev.keytone.core.ui.components

import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.unit.dp

private const val ShortWindowHeightDp = 480

val BoardPictureMaxWidth = 400.dp

@Composable
fun isShortWindow(): Boolean = LocalConfiguration.current.screenHeightDp < ShortWindowHeightDp
