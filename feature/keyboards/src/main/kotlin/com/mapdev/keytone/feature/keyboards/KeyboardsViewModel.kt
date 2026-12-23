package com.mapdev.keytone.feature.keyboards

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
class KeyboardsViewModel @Inject constructor(
    private val settingsRepository: AppSettingsRepository,
    private val catalogRepository: SoundCatalogRepository,
    private val soundController: SoundController,
    private val selectBoard: SelectBoard,
) : ViewModel() {
    val settings: StateFlow<AppSettings> = settingsRepository.settings
    val catalog: StateFlow<SoundCatalog> = catalogRepository.catalog

    fun setGrid(isGrid: Boolean) {
        viewModelScope.launch { settingsRepository.update { it.copy(keyboardGrid = isGrid) } }
    }

    fun previewBoard(board: Board) {
        soundController.previewBank(catalog.value.bankIdFor(board, settings.value.bankId))
    }

    fun stopPreview() = soundController.stopDemo()

    fun selectBoard(board: Board, bankId: String) {
        viewModelScope.launch { selectBoard.invoke(board, bankId) }
    }

    fun renameSound(id: String, name: String) {
        viewModelScope.launch { catalogRepository.renameSound(id, name) }
    }

    fun deleteSound(id: String) {
        viewModelScope.launch {
            settingsRepository.update {
                if (it.boardId == id) {
                    val defaults = AppSettings()
                    it.copy(boardId = defaults.boardId, bankId = defaults.bankId)
                } else {
                    it
                }
            }
            catalogRepository.deleteSound(id)
        }
    }
}
