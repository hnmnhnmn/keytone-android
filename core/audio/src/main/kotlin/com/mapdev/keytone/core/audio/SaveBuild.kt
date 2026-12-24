package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.data.SoundCatalogRepository
import com.mapdev.keytone.core.model.CustomSound
import com.mapdev.keytone.core.model.NamedBuild
import javax.inject.Inject

class SaveBuild @Inject constructor(
    private val settingsRepository: AppSettingsRepository,
    private val catalogRepository: SoundCatalogRepository,
) {
    suspend operator fun invoke(
        named: NamedBuild,
        rendered: RenderedBuild,
        replacedId: String? = null,
    ): CustomSound {
        val wav = KeyRecording.toWav(rendered.samples, BankLayout.Built.channels)
        val sound = catalogRepository.saveBuild(named.name, named.build, wav, replacedId)
        settingsRepository.update { it.copy(boardId = sound.id, bankId = sound.id) }
        replacedId?.let { catalogRepository.deleteSound(it) }
        return sound
    }
}
