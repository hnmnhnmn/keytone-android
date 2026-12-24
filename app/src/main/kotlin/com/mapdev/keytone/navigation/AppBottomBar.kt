package com.mapdev.keytone.navigation

import androidx.annotation.DrawableRes
import androidx.annotation.StringRes
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Stop
import androidx.compose.material3.ExperimentalMaterial3ExpressiveApi
import androidx.compose.material3.FloatingActionButton
import androidx.compose.material3.FloatingActionButtonDefaults
import androidx.compose.material3.FloatingActionButtonElevation
import androidx.compose.material3.FloatingToolbarDefaults
import androidx.compose.material3.FloatingToolbarScrollBehavior
import androidx.compose.material3.HorizontalFloatingToolbar
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme.colorScheme
import androidx.compose.material3.ToggleButton
import androidx.compose.material3.ToggleButtonDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.compose.ui.zIndex
import com.mapdev.keytone.R
import com.mapdev.keytone.core.ui.R as UiR

private data class BottomTab(
    val route: MainRoute,
    @param:StringRes val label: Int,
    @param:DrawableRes val icon: Int,
)

private val tabs = listOf(
    BottomTab(MainRoute.Home, R.string.home, R.drawable.ic_nav_home),
    BottomTab(MainRoute.Keyboards, UiR.string.keyboards, R.drawable.ic_nav_keyboard),
    BottomTab(MainRoute.Background, UiR.string.background, R.drawable.ic_nav_wave),
    BottomTab(MainRoute.Community, UiR.string.community, R.drawable.ic_nav_community),
    BottomTab(MainRoute.Settings, UiR.string.settings, R.drawable.ic_nav_setting),
)

private val ToolbarTabWidth = 52.dp
private val ToolbarTabHeight = 50.dp

@OptIn(ExperimentalMaterial3ExpressiveApi::class)
@Composable
fun AppBottomBar(
    selectedRoute: MainRoute,
    toolbarScrollBehavior: FloatingToolbarScrollBehavior,
    onRouteSelected: (MainRoute) -> Unit,
    onRouteReselected: (MainRoute) -> Unit,
    isPlaying: Boolean,
    onTogglePlay: () -> Unit,
) {
    val bottomInset = WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding()
    var visualSelectedRoute by remember(selectedRoute) { mutableStateOf(selectedRoute) }
    val toolbarColors = FloatingToolbarDefaults.vibrantFloatingToolbarColors(
        toolbarContainerColor = colorScheme.surfaceContainer,
        toolbarContentColor = colorScheme.onSurface,
        fabContainerColor = colorScheme.primary,
        fabContentColor = colorScheme.onPrimary,
    )

    Box(
        modifier = Modifier.fillMaxWidth(),
        contentAlignment = Alignment.Center,
    ) {
        HorizontalFloatingToolbar(
            expanded = true,
            scrollBehavior = toolbarScrollBehavior,
            floatingActionButton = {
                FloatingActionButton(
                    onClick = onTogglePlay,
                    shape = CircleShape,
                    containerColor = toolbarColors.fabContainerColor,
                    contentColor = toolbarColors.fabContentColor,
                    elevation = floatingActionButtonNoElevation,
                    modifier = Modifier.fillMaxSize()
                ) {
                    Icon(
                        imageVector = if (isPlaying) {
                            Icons.Rounded.Stop
                        } else {
                            Icons.Rounded.PlayArrow
                        },
                        contentDescription = stringResource(
                            if (isPlaying) UiR.string.stop else UiR.string.listen,
                        ),
                    )
                }
            },
            colors = toolbarColors,
            contentPadding = FloatingToolbarDefaults.ContentPadding,
            modifier = Modifier
                .padding(
                    top = FloatingToolbarDefaults.ScreenOffset,
                    bottom = bottomInset + FloatingToolbarDefaults.ScreenOffset,
                )
                .zIndex(1f),
            expandedShadowElevation = 0.dp
        ) {
            SlidingToolbarTabs(
                selectedRoute = visualSelectedRoute,
                onTabClick = { tab ->
                    visualSelectedRoute = tab.route
                    if (selectedRoute == tab.route) {
                        onRouteReselected(tab.route)
                    } else {
                        onRouteSelected(tab.route)
                    }
                },
            )
        }
    }
}

@Composable
private fun SlidingToolbarTabs(
    selectedRoute: MainRoute,
    onTabClick: (BottomTab) -> Unit,
) {
    val selectedIndex = tabs.indexOfFirst { it.route == selectedRoute }.coerceAtLeast(0)
    val indicatorOffset by animateDpAsState(
        targetValue = ToolbarTabWidth * selectedIndex,
        animationSpec = spring(
            dampingRatio = Spring.DampingRatioNoBouncy,
            stiffness = Spring.StiffnessMediumLow,
        ),
        label = "BottomBarSelectedTabOffset",
    )

    Box {
        Box(
            modifier = Modifier
                .offset(x = indicatorOffset)
                .width(ToolbarTabWidth)
                .height(ToolbarTabHeight)
                .clip(CircleShape)
                .background(colorScheme.primary),
        )

        Row {
            tabs.forEach { tab ->
                CompactToolbarTab(
                    tab = tab,
                    selected = selectedRoute == tab.route,
                    onClick = { onTabClick(tab) },
                )
            }
        }
    }
}

@OptIn(ExperimentalMaterial3ExpressiveApi::class)
@Composable
private fun CompactToolbarTab(
    tab: BottomTab,
    selected: Boolean,
    onClick: () -> Unit,
) {
    ToggleButton(
        checked = selected,
        onCheckedChange = { onClick() },
        colors = ToggleButtonDefaults.toggleButtonColors(
            containerColor = Color.Transparent,
            contentColor = colorScheme.onSecondaryContainer,
            checkedContainerColor = Color.Transparent,
            checkedContentColor = colorScheme.onPrimary,
        ),
        shapes = ToggleButtonDefaults.shapes(
            shape = CircleShape,
            pressedShape = CircleShape,
            checkedShape = CircleShape,
        ),
        contentPadding = PaddingValues(horizontal = 14.dp),
        modifier = Modifier
            .width(ToolbarTabWidth)
            .height(ToolbarTabHeight),
    ) {
        Icon(
            painter = painterResource(tab.icon),
            contentDescription = stringResource(tab.label),
            modifier = Modifier.size(24.dp),
        )
    }
}

val floatingActionButtonNoElevation: FloatingActionButtonElevation
    @Composable get() = FloatingActionButtonDefaults.elevation(0.dp, 0.dp, 0.dp, 0.dp)
