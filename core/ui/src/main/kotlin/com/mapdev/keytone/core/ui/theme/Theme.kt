package com.mapdev.keytone.core.ui.theme

import android.app.Activity
import android.content.Context
import android.content.ContextWrapper
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.ColorScheme
import androidx.compose.material3.Shapes
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat
import dev.sautao.productbase.core.common.ThemeMode
import dev.sautao.productbase.core.designsystem.theme.ProductBaseTheme

private val KeytoneShapes = Shapes()

@Composable
fun KeytoneTheme(
    themeMode: ThemeMode = ThemeMode.DARK,
    isPureDark: Boolean = false,
    content: @Composable () -> Unit,
) {
    val isDarkTheme = when (themeMode) {
        ThemeMode.SYSTEM -> isSystemInDarkTheme()
        ThemeMode.LIGHT -> false
        ThemeMode.DARK -> true
    }
    val darkColors = remember(isPureDark) {
        if (isPureDark) KeytoneDarkColorScheme.withPureDarkSurfaces() else KeytoneDarkColorScheme
    }
    val view = LocalView.current

    if (!view.isInEditMode) {
        DisposableEffect(isDarkTheme) {
            val window = view.context.findActivity()?.window
            if (window != null) {
                val controller = WindowCompat.getInsetsController(window, view)
                val prevLightStatusBars = controller.isAppearanceLightStatusBars
                val prevLightNavBars = controller.isAppearanceLightNavigationBars

                controller.isAppearanceLightStatusBars = !isDarkTheme
                controller.isAppearanceLightNavigationBars = !isDarkTheme

                onDispose {
                    controller.isAppearanceLightStatusBars = prevLightStatusBars
                    controller.isAppearanceLightNavigationBars = prevLightNavBars
                }
            } else {
                onDispose {}
            }
        }
    }

    ProductBaseTheme(
        themeMode = themeMode,
        dynamicColor = false,
        lightColors = KeytoneLightColorScheme,
        darkColors = darkColors,
        typography = keytoneTypography(),
        shapes = KeytoneShapes,
        content = content,
    )
}

tailrec fun Context.findActivity(): Activity? = when (this) {
    is Activity -> this
    is ContextWrapper -> baseContext.findActivity()
    else -> null
}

private fun ColorScheme.withPureDarkSurfaces(): ColorScheme = copy(
    background = Color.Black,
    onBackground = Color.White,
    surface = Color.Black,
    onSurface = Color.White,
    surfaceDim = Color.Black,
)
