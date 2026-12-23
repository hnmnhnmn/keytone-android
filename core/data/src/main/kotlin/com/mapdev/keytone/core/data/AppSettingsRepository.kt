package com.mapdev.keytone.core.data

import com.mapdev.keytone.core.model.AppSettings
import kotlinx.coroutines.flow.StateFlow

interface AppSettingsRepository {
    val settings: StateFlow<AppSettings>

    suspend fun awaitLoaded()

    suspend fun update(transform: (AppSettings) -> AppSettings)
}
