package com.mapdev.keytone.core.data

import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import com.mapdev.keytone.core.data.di.KeytonePreferences
import dev.sautao.productbase.core.common.ThemeMode
import dev.sautao.productbase.core.common.log.Logger
import dev.sautao.productbase.core.datastore.AppPreferences
import java.io.IOException
import javax.inject.Inject
import javax.inject.Singleton
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch

@Singleton
class DefaultAppearanceRepository @Inject constructor(
    private val appPreferences: AppPreferences,
    @param:KeytonePreferences private val store: DataStore<Preferences>,
    private val logger: Logger,
) : AppearanceRepository {
    private val loaded = CompletableDeferred<Unit>()
    private val _appearance = MutableStateFlow(Appearance())
    override val appearance: StateFlow<Appearance> = _appearance.asStateFlow()

    init {
        CoroutineScope(SupervisorJob() + Dispatchers.Default).launch {
            moveOldPreferences()
            combine(
                appPreferences.themeMode,
                store.data.emptyOnReadError(),
            ) { themeMode, preferences ->
                Appearance(themeMode, preferences[PureDarkKey] ?: false)
            }.collect {
                _appearance.value = it
                loaded.complete(Unit)
            }
        }
    }

    override suspend fun awaitLoaded() = loaded.await()

    override suspend fun setThemeMode(themeMode: ThemeMode) = appPreferences.setThemeMode(themeMode)

    override suspend fun setPureDark(isPureDark: Boolean) {
        store.edit { it[PureDarkKey] = isPureDark }
    }

    private suspend fun moveOldPreferences() {
        try {
            val old = store.data.first()
            if (old[MovedKey] == true) return
            appPreferences.setThemeMode(
                when (old[OldThemeKey]) {
                    "System" -> ThemeMode.SYSTEM
                    "Light" -> ThemeMode.LIGHT
                    else -> ThemeMode.DARK
                },
            )
            appPreferences.setOnboardingCompleted(old[OldOnboardingKey] ?: false)
            store.edit { it[MovedKey] = true }
        } catch (error: IOException) {
            logger.w("AppearanceRepository", "Cannot move the old preferences", error)
        }
    }

    private companion object {
        val PureDarkKey = booleanPreferencesKey("pure_dark")
        val MovedKey = booleanPreferencesKey("base_preferences_moved")
        val OldThemeKey = stringPreferencesKey("theme")
        val OldOnboardingKey = booleanPreferencesKey("has_seen_onboarding")
    }
}
