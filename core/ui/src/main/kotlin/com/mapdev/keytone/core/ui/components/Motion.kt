package com.mapdev.keytone.core.ui.components

import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.interaction.InteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.composed
import androidx.compose.ui.graphics.graphicsLayer

private const val PressedScale = 0.95f

fun <T> bouncySpring() = spring<T>(
    dampingRatio = 0.6f,
    stiffness = Spring.StiffnessMediumLow,
)

fun <T> smoothSpring() = spring<T>(
    dampingRatio = 0.86f,
    stiffness = 380f,
)

fun Modifier.pressScale(interactionSource: InteractionSource): Modifier = composed {
    val isPressed by interactionSource.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (isPressed) PressedScale else 1f,
        animationSpec = bouncySpring(),
        label = "PressScale",
    )
    graphicsLayer {
        scaleX = scale
        scaleY = scale
    }
}
