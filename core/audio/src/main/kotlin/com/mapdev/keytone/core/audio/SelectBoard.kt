package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.data.SoundCatalogRepository
import com.mapdev.keytone.core.model.Board
import javax.inject.Inject

class SelectBoard @Inject constructor(
    private val settingsRepository: AppSettingsRepository,
    private val catalogRepository: SoundCatalogRepository,
    private val soundController: SoundController,
) {
    suspend operator fun invoke(board: Board, bankId: String? = null) {
        val preferred = bankId ?: settingsRepository.settings.value.bankId
        val bank = catalogRepository.catalog.value.bankIdFor(board, preferred)
        settingsRepository.update { it.copy(boardId = board.id, bankId = bank) }
        soundController.playDemo(bank)
    }
}
