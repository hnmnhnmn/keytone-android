package com.mapdev.keytone.feature.welcome

import androidx.lifecycle.ViewModel
import com.mapdev.keytone.core.audio.SoundController
import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.data.SoundCatalogRepository
import com.mapdev.keytone.core.model.AppSettings
import com.mapdev.keytone.core.model.SoundCatalog
import dagger.hilt.android.lifecycle.HiltViewModel
import javax.inject.Inject
import kotlinx.coroutines.flow.StateFlow

@HiltViewModel
class WelcomeViewModel @Inject constructor(
    settingsRepository: AppSettingsRepository,
    catalogRepository: SoundCatalogRepository,
    private val soundController: SoundController,
) : ViewModel() {
    val settings: StateFlow<AppSettings> = settingsRepository.settings
    val catalog: StateFlow<SoundCatalog> = catalogRepository.catalog
    val isPlaying: StateFlow<Boolean> = soundController.isDemoPlaying

    fun togglePlay() = soundController.toggleDemo()
}
