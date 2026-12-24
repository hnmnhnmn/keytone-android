package com.mapdev.keytone

import androidx.compose.animation.core.animate
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.isImeVisible
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExperimentalMaterial3ExpressiveApi
import androidx.compose.material3.FloatingToolbarDefaults
import androidx.compose.material3.FloatingToolbarExitDirection
import androidx.compose.material3.Scaffold
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.nestedscroll.nestedScroll
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation3.runtime.entryProvider
import androidx.navigation3.ui.NavDisplay
import com.mapdev.keytone.core.ui.components.smoothSpring
import com.mapdev.keytone.feature.background.BackgroundScreen
import com.mapdev.keytone.feature.builds.CommunityScreen
import com.mapdev.keytone.feature.feed.FeedScreen
import com.mapdev.keytone.feature.home.HomeScreen
import com.mapdev.keytone.feature.keyboards.KeyboardsScreen
import com.mapdev.keytone.feature.preferences.SettingsScreen
import com.mapdev.keytone.navigation.AppBottomBar
import com.mapdev.keytone.navigation.AppRoute
import com.mapdev.keytone.navigation.MainRoute
import com.mapdev.keytone.navigation.rememberMainNavTab

private const val TabStartScale = 0.96f

private fun tabTransition() =
    fadeIn(smoothSpring()) + scaleIn(smoothSpring(), initialScale = TabStartScale) togetherWith
        fadeOut(smoothSpring())

@OptIn(
    ExperimentalMaterial3ExpressiveApi::class,
    ExperimentalMaterial3Api::class,
    ExperimentalLayoutApi::class,
)
@Composable
fun MainScreen(
    viewModel: MainViewModel,
    onNavigate: (AppRoute) -> Unit,
) {
    val tabs = rememberMainNavTab()
    val isPlaying by viewModel.isPlaying.collectAsStateWithLifecycle()
    val toolbarScrollBehavior = FloatingToolbarDefaults.exitAlwaysScrollBehavior(
        exitDirection = FloatingToolbarExitDirection.Bottom,
    )

    val settings by viewModel.settings.collectAsStateWithLifecycle()
    val isFeed = tabs.topLevelKey == MainRoute.Keyboards && !settings.keyboardGrid

    LaunchedEffect(tabs.topLevelKey, isFeed) {
        val state = toolbarScrollBehavior.state
        animate(
            initialValue = state.offset,
            targetValue = 0f,
            animationSpec = toolbarScrollBehavior.snapAnimationSpec,
        ) { offset, _ -> state.offset = offset }
        state.contentOffset = 0f
    }

    Scaffold(
        modifier = if (isFeed) Modifier else Modifier.nestedScroll(toolbarScrollBehavior),
        bottomBar = {
            if (!WindowInsets.isImeVisible) {
                AppBottomBar(
                    selectedRoute = tabs.topLevelKey,
                    toolbarScrollBehavior = toolbarScrollBehavior,
                    onRouteSelected = tabs::switchTo,
                    onRouteReselected = tabs::reselect,
                    isPlaying = isPlaying,
                    onTogglePlay = viewModel::togglePlay,
                )
            }
        },
    ) { contentPadding ->
        NavDisplay(
            backStack = tabs.backStack,
            onBack = tabs::removeLast,
            transitionSpec = { tabTransition() },
            popTransitionSpec = { tabTransition() },
            predictivePopTransitionSpec = { tabTransition() },
            entryProvider = entryProvider {
                entry<MainRoute.Home> {
                    HomeScreen(
                        contentPadding = contentPadding,
                        onBrowse = { tabs.switchTo(MainRoute.Keyboards) },
                    )
                }
                entry<MainRoute.Keyboards> {
                    KeyboardsScreen(
                        contentPadding = contentPadding,
                        onRecord = { onNavigate(AppRoute.Record) },
                        feed = { onShowGrid ->
                            FeedScreen(contentPadding = contentPadding, onShowGrid = onShowGrid)
                        },
                    )
                }
                entry<MainRoute.Background> {
                    BackgroundScreen(contentPadding = contentPadding)
                }
                entry<MainRoute.Community> {
                    CommunityScreen(
                        contentPadding = contentPadding,
                        onNewBuild = { onNavigate(AppRoute.Build()) },
                        onEditSound = { onNavigate(AppRoute.Build(soundId = it)) },
                        onOpenBuild = {
                            onNavigate(AppRoute.Build(code = it.build.toCode(), name = it.name))
                        },
                    )
                }
                entry<MainRoute.Settings> {
                    SettingsScreen(
                        contentPadding = contentPadding,
                        versionName = BuildConfig.VERSION_NAME,
                        supportedLocales = BuildConfig.SUPPORTED_LOCALES,
                        onOpenAppearance = { onNavigate(AppRoute.Appearance) },
                        onOpenKeyboardTheme = { onNavigate(AppRoute.KeyboardTheme) },
                        onOpenCredits = { onNavigate(AppRoute.Credits) },
                        onOpenLicenses = { onNavigate(AppRoute.OpenSourceLicenses) },
                    )
                }
            },
        )
    }
}
