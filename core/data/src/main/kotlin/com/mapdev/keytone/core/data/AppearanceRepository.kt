package com.mapdev.keytone.core.data

import dev.sautao.productbase.core.common.ThemeMode
import kotlinx.coroutines.flow.StateFlow

data class Appearance(
    val themeMode: ThemeMode = ThemeMode.DARK,
    val isPureDark: Boolean = false,
)

interface AppearanceRepository {
    val appearance: StateFlow<Appearance>

    suspend fun awaitLoaded()

    suspend fun setThemeMode(themeMode: ThemeMode)

    suspend fun setPureDark(isPureDark: Boolean)
}
