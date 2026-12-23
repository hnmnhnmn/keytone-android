package com.mapdev.keytone.core.data

import androidx.datastore.preferences.core.PreferenceDataStoreFactory
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import dev.sautao.productbase.core.common.ThemeMode
import dev.sautao.productbase.core.common.log.NoOpLogger
import dev.sautao.productbase.core.testing.FakeAppPreferences
import java.io.File
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.rules.TemporaryFolder

class DefaultAppearanceRepositoryTest {
    @get:Rule
    val folder = TemporaryFolder()

    private val appPreferences = FakeAppPreferences()
    private val store by lazy {
        PreferenceDataStoreFactory.create { File(folder.root, "test.preferences_pb") }
    }

    private suspend fun open() =
        DefaultAppearanceRepository(appPreferences, store, NoOpLogger()).also { it.awaitLoaded() }

    @Test
    fun firstStartIsDarkAndShowsOnboarding() = runBlocking {
        assertEquals(Appearance(ThemeMode.DARK, isPureDark = false), open().appearance.value)
        assertFalse(appPreferences.onboardingCompleted.first())
    }

    @Test
    fun movesTheOldPreferencesOnce() = runBlocking {
        store.edit {
            it[stringPreferencesKey("theme")] = "Light"
            it[booleanPreferencesKey("pure_dark")] = true
            it[booleanPreferencesKey("has_seen_onboarding")] = true
        }
        val repository = open()
        assertEquals(Appearance(ThemeMode.LIGHT, isPureDark = true), repository.appearance.value)
        assertTrue(appPreferences.onboardingCompleted.first())

        repository.setThemeMode(ThemeMode.SYSTEM)
        assertEquals(ThemeMode.SYSTEM, open().appearance.value.themeMode)
    }
}
