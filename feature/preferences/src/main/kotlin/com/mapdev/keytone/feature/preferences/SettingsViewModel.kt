package com.mapdev.keytone.feature.preferences

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.data.Appearance
import com.mapdev.keytone.core.data.AppearanceRepository
import com.mapdev.keytone.core.model.AppSettings
import dagger.hilt.android.lifecycle.HiltViewModel
import javax.inject.Inject
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch

@HiltViewModel
class SettingsViewModel @Inject constructor(
    private val settingsRepository: AppSettingsRepository,
    appearanceRepository: AppearanceRepository,
) : ViewModel() {
    val settings: StateFlow<AppSettings> = settingsRepository.settings
    val appearance: StateFlow<Appearance> = appearanceRepository.appearance

    fun update(transform: (AppSettings) -> AppSettings) {
        viewModelScope.launch { settingsRepository.update(transform) }
    }
}
