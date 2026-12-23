package com.mapdev.keytone.core.ui.components

import androidx.compose.material3.ExperimentalMaterial3ExpressiveApi
import androidx.compose.material3.ListItemDefaults
import androidx.compose.material3.ListItemShapes
import androidx.compose.material3.MaterialShapes
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.toShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Shape

@OptIn(ExperimentalMaterial3ExpressiveApi::class)
@Composable
fun cookieShape(sides: Int = 9): Shape = when (sides) {
    4 -> MaterialShapes.Cookie4Sided.toShape()
    6 -> MaterialShapes.Cookie6Sided.toShape()
    7 -> MaterialShapes.Cookie7Sided.toShape()
    12 -> MaterialShapes.Cookie12Sided.toShape()
    else -> MaterialShapes.Cookie9Sided.toShape()
}

@OptIn(ExperimentalMaterial3ExpressiveApi::class)
val singleSettingsItemShapes: ListItemShapes
    @Composable get() = ListItemShapes(
        MaterialTheme.shapes.largeIncreased,
        MaterialTheme.shapes.largeIncreased,
        MaterialTheme.shapes.largeIncreased,
        MaterialTheme.shapes.largeIncreased,
        MaterialTheme.shapes.largeIncreased,
        MaterialTheme.shapes.largeIncreased,
    )

@OptIn(ExperimentalMaterial3ExpressiveApi::class)
val settingsListItemColors
    @Composable get() = ListItemDefaults.segmentedColors(
        containerColor = MaterialTheme.colorScheme.surfaceContainer,
    )
