package com.mapdev.keytone.feature.background

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.mapdev.keytone.core.audio.SoundController
import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.data.SoundCatalogRepository
import com.mapdev.keytone.core.model.AmbienceLoop
import com.mapdev.keytone.core.model.AppSettings
import dagger.hilt.android.lifecycle.HiltViewModel
import javax.inject.Inject
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch

@HiltViewModel
class BackgroundViewModel @Inject constructor(
    private val settingsRepository: AppSettingsRepository,
    catalogRepository: SoundCatalogRepository,
    private val soundController: SoundController,
) : ViewModel() {
    val settings: StateFlow<AppSettings> = settingsRepository.settings
    val ambience: List<AmbienceLoop> = catalogRepository.ambience

    fun setAmbience(id: String?) {
        viewModelScope.launch {
            settingsRepository.update { it.copy(ambienceId = id) }
            if (id != null) soundController.previewAmbience()
        }
    }

    fun setAmbienceVolume(volume: Float) {
        viewModelScope.launch {
            settingsRepository.update { it.copy(ambienceVolume = volume) }
            soundController.previewAmbience()
        }
    }

    fun setOnlyTyping(isOnlyTyping: Boolean) {
        viewModelScope.launch { settingsRepository.update { it.copy(ambienceOnlyTyping = isOnlyTyping) } }
    }
}
