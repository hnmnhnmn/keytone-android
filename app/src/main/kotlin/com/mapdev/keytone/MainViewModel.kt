package com.mapdev.keytone

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.mapdev.keytone.core.audio.SoundController
import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.data.Appearance
import com.mapdev.keytone.core.data.AppearanceRepository
import com.mapdev.keytone.core.model.AppSettings
import com.mapdev.keytone.core.model.NamedBuild
import dagger.hilt.android.lifecycle.HiltViewModel
import dev.sautao.productbase.core.datastore.AppPreferences
import javax.inject.Inject
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.emitAll
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.flow.stateIn

@HiltViewModel
class MainViewModel @Inject constructor(
    settingsRepository: AppSettingsRepository,
    appearanceRepository: AppearanceRepository,
    appPreferences: AppPreferences,
    private val soundController: SoundController,
) : ViewModel() {
    val settings: StateFlow<AppSettings> = settingsRepository.settings
    val appearance: StateFlow<Appearance> = appearanceRepository.appearance
    val isPlaying: StateFlow<Boolean> = soundController.isDemoPlaying
    val onboardingCompleted: StateFlow<Boolean?> = flow {
        settingsRepository.awaitLoaded()
        appearanceRepository.awaitLoaded()
        emitAll(appPreferences.onboardingCompleted)
    }.stateIn(viewModelScope, SharingStarted.Eagerly, null)

    private val _sharedBuild = MutableStateFlow<NamedBuild?>(null)
    val sharedBuild: StateFlow<NamedBuild?> = _sharedBuild.asStateFlow()

    fun openLink(link: String) {
        NamedBuild.parse(link)?.let { _sharedBuild.value = it }
    }

    fun onLinkOpened() {
        _sharedBuild.value = null
    }

    fun togglePlay() = soundController.toggleDemo()

    override fun onCleared() = soundController.stopDemo()
}
