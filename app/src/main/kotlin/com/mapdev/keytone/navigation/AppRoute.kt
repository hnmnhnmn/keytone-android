package com.mapdev.keytone.navigation

import androidx.navigation3.runtime.NavKey
import kotlinx.serialization.Serializable

@Serializable
sealed interface AppRoute : NavKey {
    @Serializable
    data object Onboarding : AppRoute

    @Serializable
    data object Main : AppRoute

    @Serializable
    data object Record : AppRoute

    @Serializable
    data class Build(
        val soundId: String? = null,
        val code: String? = null,
        val name: String = "",
    ) : AppRoute

    @Serializable
    data object Appearance : AppRoute

    @Serializable
    data object KeyboardTheme : AppRoute

    @Serializable
    data object Credits : AppRoute

    @Serializable
    data object OpenSourceLicenses : AppRoute
}


@Serializable
sealed interface MainRoute : NavKey {

    val routeKey: String

    @Serializable
    data object Home : MainRoute {
        override val routeKey = "home"
    }

    @Serializable
    data object Keyboards : MainRoute {
        override val routeKey = "keyboards"
    }

    @Serializable
    data object Background : MainRoute {
        override val routeKey = "background"
    }

    @Serializable
    data object Community : MainRoute {
        override val routeKey = "community"
    }

    @Serializable
    data object Settings : MainRoute {
        override val routeKey = "settings"
    }

    companion object {
        fun fromRouteKey(routeKey: String): MainRoute =
            when (routeKey) {
                Home.routeKey -> Home
                Keyboards.routeKey -> Keyboards
                Background.routeKey -> Background
                Community.routeKey -> Community
                Settings.routeKey -> Settings
                else -> Home
            }
    }
}
