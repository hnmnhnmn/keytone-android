package com.mapdev.keytone.core.data

import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.floatPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import com.mapdev.keytone.core.data.di.KeytonePreferences
import com.mapdev.keytone.core.model.AppSettings
import com.mapdev.keytone.core.model.KeyShape
import com.mapdev.keytone.core.model.KeyboardColors
import com.mapdev.keytone.core.model.KeyboardTheme
import com.mapdev.keytone.core.model.TypingLanguage
import java.util.Locale
import javax.inject.Inject
import javax.inject.Singleton
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.launch

@Singleton
class DefaultAppSettingsRepository @Inject constructor(
    @param:KeytonePreferences private val store: DataStore<Preferences>,
) : AppSettingsRepository {
    private val loaded = CompletableDeferred<Unit>()
    private val _settings = MutableStateFlow(AppSettings())
    override val settings: StateFlow<AppSettings> = _settings.asStateFlow()

    init {
        CoroutineScope(SupervisorJob() + Dispatchers.Default).launch {
            store.data.emptyOnReadError().map(::read).collect {
                _settings.value = it
                loaded.complete(Unit)
            }
        }
    }

    override suspend fun awaitLoaded() = loaded.await()

    override suspend fun update(transform: (AppSettings) -> AppSettings) {
        store.edit { preferences ->
            val value = transform(read(preferences))
            preferences[BoardKey] = value.boardId
            preferences[BankKey] = value.bankId
            preferences[SoundEnabledKey] = value.soundEnabled
            preferences[VolumeKey] = value.volume
            preferences[ReleaseSoundsKey] = value.releaseSounds
            preferences[MuteWhenSilentKey] = value.muteWhenSilent
            preferences[AmbienceKey] = value.ambienceId.orEmpty()
            preferences[AmbienceVolumeKey] = value.ambienceVolume
            preferences[AmbienceOnlyTypingKey] = value.ambienceOnlyTyping
            preferences[TypingLanguageKey] = value.typingLanguage.name
            preferences[NumberRowKey] = value.numberRow
            preferences[HapticsKey] = value.haptics
            preferences[KeyPopupKey] = value.keyPopup
            preferences[AutoCapitalizeKey] = value.autoCapitalize
            preferences[LikedBoardsKey] = value.likedBoards
            preferences[HiddenCommentsKey] = value.hiddenComments
            preferences[KeyboardGridKey] = value.keyboardGrid
            preferences[KeyboardThemeKey] = value.keyboardTheme.id
            preferences[KeyboardColorsKey] = value.customKeyboardColors?.encode().orEmpty()
            preferences[KeyShapeKey] = value.keyShape.name
        }
    }

    private fun read(preferences: Preferences): AppSettings {
        val default = AppSettings()
        return AppSettings(
            boardId = preferences[BoardKey] ?: default.boardId,
            bankId = preferences[BankKey] ?: default.bankId,
            soundEnabled = preferences[SoundEnabledKey] ?: default.soundEnabled,
            volume = preferences[VolumeKey] ?: default.volume,
            releaseSounds = preferences[ReleaseSoundsKey] ?: default.releaseSounds,
            muteWhenSilent = preferences[MuteWhenSilentKey] ?: default.muteWhenSilent,
            ambienceId = preferences[AmbienceKey]?.takeIf(String::isNotEmpty),
            ambienceVolume = preferences[AmbienceVolumeKey] ?: default.ambienceVolume,
            ambienceOnlyTyping = preferences[AmbienceOnlyTypingKey] ?: default.ambienceOnlyTyping,
            typingLanguage = TypingLanguage.entries
                .firstOrNull { it.name == preferences[TypingLanguageKey] }
                ?: deviceTypingLanguage(),
            numberRow = preferences[NumberRowKey] ?: default.numberRow,
            haptics = preferences[HapticsKey] ?: default.haptics,
            keyPopup = preferences[KeyPopupKey] ?: default.keyPopup,
            autoCapitalize = preferences[AutoCapitalizeKey] ?: default.autoCapitalize,
            likedBoards = preferences[LikedBoardsKey] ?: default.likedBoards,
            hiddenComments = preferences[HiddenCommentsKey] ?: default.hiddenComments,
            keyboardGrid = preferences[KeyboardGridKey] ?: default.keyboardGrid,
            keyboardTheme = KeyboardTheme.of(preferences[KeyboardThemeKey]),
            customKeyboardColors = preferences[KeyboardColorsKey]?.let(KeyboardColors::decode),
            keyShape = KeyShape.entries.firstOrNull { it.name == preferences[KeyShapeKey] }
                ?: default.keyShape,
        )
    }

    private fun deviceTypingLanguage(): TypingLanguage =
        if (Locale.getDefault().language == "vi") {
            TypingLanguage.Vietnamese
        } else {
            TypingLanguage.English
        }

    private companion object {
        val BoardKey = stringPreferencesKey("board")
        val BankKey = stringPreferencesKey("bank")
        val SoundEnabledKey = booleanPreferencesKey("sound_enabled")
        val VolumeKey = floatPreferencesKey("volume")
        val ReleaseSoundsKey = booleanPreferencesKey("release_sounds")
        val MuteWhenSilentKey = booleanPreferencesKey("mute_when_silent")
        val AmbienceKey = stringPreferencesKey("ambience")
        val AmbienceVolumeKey = floatPreferencesKey("ambience_volume")
        val AmbienceOnlyTypingKey = booleanPreferencesKey("ambience_only_typing")
        val TypingLanguageKey = stringPreferencesKey("typing_language")
        val NumberRowKey = booleanPreferencesKey("number_row")
        val HapticsKey = booleanPreferencesKey("haptics")
        val KeyPopupKey = booleanPreferencesKey("key_popup")
        val AutoCapitalizeKey = booleanPreferencesKey("auto_capitalize")
        val LikedBoardsKey = stringSetPreferencesKey("liked_boards")
        val HiddenCommentsKey = stringSetPreferencesKey("hidden_comments")
        val KeyboardGridKey = booleanPreferencesKey("keyboard_grid")
        val KeyboardThemeKey = stringPreferencesKey("keyboard_theme")
        val KeyboardColorsKey = stringPreferencesKey("keyboard_colors")
        val KeyShapeKey = stringPreferencesKey("key_shape")
    }
}
