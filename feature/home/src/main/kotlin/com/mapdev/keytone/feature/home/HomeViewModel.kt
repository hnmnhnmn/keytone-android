package com.mapdev.keytone.feature.home

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.mapdev.keytone.core.audio.SelectBoard
import com.mapdev.keytone.core.audio.SoundController
import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.data.SoundCatalogRepository
import com.mapdev.keytone.core.model.AppSettings
import com.mapdev.keytone.core.model.Board
import com.mapdev.keytone.core.model.SoundCatalog
import dagger.hilt.android.lifecycle.HiltViewModel
import javax.inject.Inject
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch

@HiltViewModel
class HomeViewModel @Inject constructor(
    private val settingsRepository: AppSettingsRepository,
    catalogRepository: SoundCatalogRepository,
    private val soundController: SoundController,
    private val selectBoard: SelectBoard,
) : ViewModel() {
    val settings: StateFlow<AppSettings> = settingsRepository.settings
    val catalog: StateFlow<SoundCatalog> = catalogRepository.catalog

    fun selectBoard(board: Board, bankId: String) {
        viewModelScope.launch { selectBoard.invoke(board, bankId) }
    }

    fun setSoundEnabled(isEnabled: Boolean) {
        viewModelScope.launch { settingsRepository.update { it.copy(soundEnabled = isEnabled) } }
    }

    fun setReleaseSounds(isEnabled: Boolean) {
        viewModelScope.launch { settingsRepository.update { it.copy(releaseSounds = isEnabled) } }
    }

    fun setVolume(volume: Float) {
        viewModelScope.launch {
            settingsRepository.update { it.copy(volume = volume) }
            soundController.playDemo(settings.value.bankId, "a")
        }
    }
}
