package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.data.SoundCatalogRepository
import com.mapdev.keytone.core.model.SoundBank
import javax.inject.Inject
import kotlin.math.abs

class BankReader @Inject constructor(
    private val catalogRepository: SoundCatalogRepository,
) {
    fun read(id: String): BankSamples {
        val bytes = catalogRepository.readBank(id)
        val gain = catalogRepository.catalog.value.banks[id]?.gain ?: SoundBank.DefaultGain
        if (WavReader.isWav(bytes)) return WavReader.readBank(bytes, gain)
        return BankSamples(trimLead(AudioDecoder.decode(bytes, 1, MaxFrames)), gain)
    }

    companion object {
        private const val BankFrames = 70_560
        private const val MarkerSearch = 8_000
        private const val MarkerToBank = 8_820
        private const val MaxFrames = 100_000

        // Decoders add a different delay on each phone, so scripts/sounds.py puts a marker
        // before the recording and the slices are counted from there.
        fun trimLead(decoded: ShortArray): ShortArray {
            require(decoded.size > MarkerSearch) { "The recording is too short" }
            val marker = (0 until MarkerSearch).maxBy { abs(decoded[it].toInt()) }
            val start = marker + MarkerToBank
            return decoded.copyOfRange(start, start + BankFrames)
        }
    }
}
