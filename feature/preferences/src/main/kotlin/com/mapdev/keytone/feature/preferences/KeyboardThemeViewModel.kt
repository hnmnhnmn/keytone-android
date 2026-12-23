package com.mapdev.keytone.feature.preferences

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.mapdev.keytone.core.audio.KeySound
import com.mapdev.keytone.core.audio.SoundController
import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.model.AppSettings
import dagger.hilt.android.lifecycle.HiltViewModel
import javax.inject.Inject
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch

@HiltViewModel
class KeyboardThemeViewModel @Inject constructor(
    private val settingsRepository: AppSettingsRepository,
    private val soundController: SoundController,
) : ViewModel() {
    val settings: StateFlow<AppSettings> = settingsRepository.settings

    fun update(transform: (AppSettings) -> AppSettings) {
        viewModelScope.launch { settingsRepository.update(transform) }
    }

    fun warmUp() = soundController.warmUp()

    fun pressKey(sound: KeySound, up: Boolean) = soundController.press(sound, up)
}
