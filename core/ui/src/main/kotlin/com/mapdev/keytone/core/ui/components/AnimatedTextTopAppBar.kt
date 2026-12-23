package com.mapdev.keytone.core.ui.components

import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.MediumTopAppBar
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBarColors
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.material3.TopAppBarScrollBehavior
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.lerp
import com.mapdev.keytone.core.ui.theme.unbounded

val appTopBarColors: TopAppBarColors
    @Composable get() = TopAppBarDefaults.topAppBarColors(
        containerColor = MaterialTheme.colorScheme.background,
        scrolledContainerColor = MaterialTheme.colorScheme.background,
    )

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun AnimatedTextTopAppBar(
    title: String,
    modifier: Modifier = Modifier,
    navigationIcon: @Composable () -> Unit = {},
    actions: @Composable RowScope.() -> Unit = {},
    windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
    colors: TopAppBarColors = appTopBarColors,
    scrollBehavior: TopAppBarScrollBehavior? = null,
) {
    val expandedStyle = MaterialTheme.typography.headlineLarge.copy(
        fontWeight = FontWeight.Bold,
        fontFamily = unbounded,
    )
    val collapsedStyle = MaterialTheme.typography.titleLarge
    val fraction = scrollBehavior?.state?.collapsedFraction ?: 0f
    val textStyle = TextStyle(
        fontSize = lerp(expandedStyle.fontSize, collapsedStyle.fontSize, fraction),
        fontWeight = FontWeight.SemiBold,
        fontFamily = expandedStyle.fontFamily,
    )

    MediumTopAppBar(
        title = {
            Text(
                text = title,
                style = textStyle,
                modifier = Modifier.fillMaxWidth(),
            )
        },
        modifier = modifier,
        navigationIcon = navigationIcon,
        actions = actions,
        windowInsets = windowInsets,
        colors = colors,
        scrollBehavior = scrollBehavior,
    )
}
