package com.mapdev.keytone.navigation

import androidx.compose.runtime.Composable
import androidx.compose.runtime.saveable.Saver
import androidx.compose.runtime.saveable.rememberSaveable

private val mainNavigationSaver =
    Saver<TopLevelBackStack<MainRoute>, String>(
        save = { it.topLevelKey.routeKey },
        restore = { savedRoute ->
            TopLevelBackStack<MainRoute>(MainRoute.Home).apply {
                switchTo(MainRoute.fromRouteKey(savedRoute))
            }
        },
    )

@Composable
fun rememberMainNavTab(): TopLevelBackStack<MainRoute> {
    return rememberSaveable(saver = mainNavigationSaver) {
        TopLevelBackStack(MainRoute.Home)
    }
}
