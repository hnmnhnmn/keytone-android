package com.mapdev.keytone.keyboard

import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.remember
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.compositeOver
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.graphics.toArgb
import com.mapdev.keytone.core.model.KeyShape
import com.mapdev.keytone.core.model.KeyboardColors

private const val FunctionKeyBlend = 0.45f
private const val PressedBlend = 0.5f
private const val HintAlpha = 0.72f

@Immutable
data class KeyboardStyle(
    val background: Color,
    val key: Color,
    val functionKey: Color,
    val text: Color,
    val hint: Color,
    val accent: Color,
    val onAccent: Color,
    val pressed: Color,
    val onPressed: Color,
    val shape: Shape,
) {
    fun toColors() = KeyboardColors(
        background = background.toArgb(),
        key = key.toArgb(),
        text = text.toArgb(),
        accent = accent.toArgb(),
    )
}

@Composable
fun rememberKeyboardStyle(colors: KeyboardColors?, keyShape: KeyShape): KeyboardStyle {
    val scheme = MaterialTheme.colorScheme
    val shapes = MaterialTheme.shapes
    return remember(colors, keyShape, scheme, shapes) {
        val shape = when (keyShape) {
            KeyShape.Square -> shapes.extraSmall
            KeyShape.Soft -> shapes.medium
            KeyShape.Round -> CircleShape
        }
        if (colors == null) {
            KeyboardStyle(
                background = scheme.surfaceContainerLow,
                key = scheme.surfaceContainerHighest,
                functionKey = scheme.surfaceContainerHigh,
                text = scheme.onSurface,
                hint = scheme.onSurfaceVariant,
                accent = scheme.primary,
                onAccent = scheme.onPrimary,
                pressed = scheme.primaryContainer,
                onPressed = scheme.onPrimaryContainer,
                shape = shape,
            )
        } else {
            val background = Color(colors.background)
            val key = Color(colors.key)
            val text = Color(colors.text)
            val accent = Color(colors.accent)
            val pressed = lerp(key, accent, PressedBlend)
            KeyboardStyle(
                background = background,
                key = key,
                functionKey = lerp(key, background, FunctionKeyBlend),
                text = text,
                hint = text.copy(alpha = HintAlpha).compositeOver(key),
                accent = accent,
                onAccent = accent.readableContent(),
                pressed = pressed,
                onPressed = pressed.readableContent(),
                shape = shape,
            )
        }
    }
}

fun contrast(first: Color, second: Color): Float {
    val a = first.luminance() + 0.05f
    val b = second.luminance() + 0.05f
    return if (a > b) a / b else b / a
}

private fun Color.readableContent(): Color =
    if (contrast(this, Color.White) >= contrast(this, Color.Black)) Color.White else Color.Black
