package com.mapdev.keytone

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.EnterTransition
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation3.runtime.entryProvider
import androidx.navigation3.runtime.rememberNavBackStack
import androidx.navigation3.ui.NavDisplay
import com.mapdev.keytone.core.ui.components.smoothSpring
import com.mapdev.keytone.feature.builds.BuildScreen
import com.mapdev.keytone.feature.preferences.AppearanceScreen
import com.mapdev.keytone.feature.preferences.CreditsScreen
import com.mapdev.keytone.feature.preferences.KeyboardThemeScreen
import com.mapdev.keytone.feature.preferences.OpenSourceLicensesScreen
import com.mapdev.keytone.feature.record.RecordScreen
import com.mapdev.keytone.feature.welcome.OnboardingScreen
import com.mapdev.keytone.navigation.AppRoute

private const val CoveredAlpha = 0.6f

private fun popTransition() =
    slideInHorizontally(smoothSpring()) { -it / 4 } + fadeIn(initialAlpha = CoveredAlpha) togetherWith
        slideOutHorizontally(smoothSpring()) { it }

@Composable
fun KeytoneApp(viewModel: MainViewModel) {
    val onboardingCompleted by viewModel.onboardingCompleted.collectAsStateWithLifecycle()
    val sharedBuild by viewModel.sharedBuild.collectAsStateWithLifecycle()
    val backStack = rememberNavBackStack(AppRoute.Main)
    val goBack: () -> Unit = {
        if (backStack.size > 1) backStack.removeLastOrNull()
    }

    LaunchedEffect(onboardingCompleted) {
        when (onboardingCompleted) {
            false -> if (AppRoute.Onboarding !in backStack) backStack.add(AppRoute.Onboarding)
            true -> backStack.removeAll { it is AppRoute.Onboarding }
            null -> Unit
        }
    }

    LaunchedEffect(onboardingCompleted, sharedBuild) {
        val shared = sharedBuild ?: return@LaunchedEffect
        if (onboardingCompleted != true) return@LaunchedEffect
        backStack.removeAll { it is AppRoute.Build }
        backStack.add(AppRoute.Build(code = shared.build.toCode(), name = shared.name))
        viewModel.onLinkOpened()
    }

    NavDisplay(
        backStack = backStack,
        onBack = goBack,
        transitionSpec = {
            slideInHorizontally(smoothSpring()) { it } togetherWith
                slideOutHorizontally(smoothSpring()) { -it / 4 } + fadeOut(targetAlpha = CoveredAlpha)
        },
        popTransitionSpec = { popTransition() },
        predictivePopTransitionSpec = { popTransition() },
        entryProvider = entryProvider {
            entry<AppRoute.Onboarding> {
                OnboardingScreen()
            }
            entry<AppRoute.Main> {
                MainScreen(viewModel = viewModel, onNavigate = backStack::add)
            }
            entry<AppRoute.Record> {
                RecordScreen(onBack = goBack)
            }
            entry<AppRoute.Build> { route ->
                BuildScreen(
                    soundId = route.soundId,
                    code = route.code,
                    name = route.name,
                    onBack = goBack,
                )
            }
            entry<AppRoute.Appearance> {
                AppearanceScreen(onBack = goBack)
            }
            entry<AppRoute.KeyboardTheme> {
                KeyboardThemeScreen(onBack = goBack)
            }
            entry<AppRoute.OpenSourceLicenses> {
                OpenSourceLicensesScreen(librariesRes = R.raw.aboutlibraries, onBack = goBack)
            }
            entry<AppRoute.Credits> {
                CreditsScreen(onBack = goBack)
            }
        },
    )

    AnimatedVisibility(
        visible = onboardingCompleted == null,
        enter = EnterTransition.None,
        exit = fadeOut(tween(durationMillis = 400)),
    ) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(MaterialTheme.colorScheme.background),
        )
    }
}
