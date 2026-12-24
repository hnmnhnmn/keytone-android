package com.mapdev.keytone.feature.record

import androidx.annotation.StringRes
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.mapdev.keytone.core.audio.BankSamples
import com.mapdev.keytone.core.audio.KeyRecorder
import com.mapdev.keytone.core.audio.KeyRecording
import com.mapdev.keytone.core.audio.RecordingProgress
import com.mapdev.keytone.core.audio.SoundController
import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.data.SoundCatalogRepository
import com.mapdev.keytone.core.model.Board
import com.mapdev.keytone.core.model.SoundCatalog
import dagger.hilt.android.lifecycle.HiltViewModel
import dev.sautao.productbase.core.common.log.Logger
import java.io.IOException
import javax.inject.Inject
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

sealed interface RecordState {
    data class Idle(@param:StringRes val message: Int? = null) : RecordState

    data class Recording(val progress: RecordingProgress) : RecordState

    class Review(
        val samples: ShortArray,
        val presses: Int,
        val isSaving: Boolean = false,
        @param:StringRes val message: Int? = null,
    ) : RecordState
}

@HiltViewModel
class RecordViewModel @Inject constructor(
    private val recorder: KeyRecorder,
    private val soundController: SoundController,
    private val settingsRepository: AppSettingsRepository,
    private val catalogRepository: SoundCatalogRepository,
    private val logger: Logger,
) : ViewModel() {
    val catalog: StateFlow<SoundCatalog> = catalogRepository.catalog
    val isPlaying: StateFlow<Boolean> = soundController.isDemoPlaying

    private val _state = MutableStateFlow<RecordState>(RecordState.Idle())
    val state: StateFlow<RecordState> = _state.asStateFlow()

    @Volatile
    private var isFinishing = false
    private var job: Job? = null

    fun start() {
        if (_state.value is RecordState.Recording) return
        soundController.stopDemo()
        isFinishing = false
        _state.value = RecordState.Recording(RecordingProgress())
        job = viewModelScope.launch {
            _state.value = try {
                delay(QuietMs)
                val recording = recorder.record(
                    shouldStop = { isFinishing },
                    onProgress = { _state.value = RecordState.Recording(it) },
                )
                withContext(Dispatchers.Default) { review(recording) }
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                logger.w("RecordViewModel", "Recording failed", e)
                RecordState.Idle(R.string.record_failed)
            }
        }
    }

    fun finish() {
        isFinishing = true
    }

    fun reset() {
        job?.cancel()
        soundController.stopDemo()
        _state.value = RecordState.Idle()
    }

    fun togglePlay() {
        val review = _state.value as? RecordState.Review ?: return
        if (isPlaying.value) {
            soundController.stopDemo()
        } else {
            soundController.playRecording(BankSamples(review.samples))
        }
    }

    fun save(name: String, picture: Board, onSaved: () -> Unit) {
        val review = _state.value as? RecordState.Review ?: return
        if (review.isSaving) return
        soundController.stopDemo()
        _state.value = RecordState.Review(review.samples, review.presses, isSaving = true)
        viewModelScope.launch {
            try {
                val wav = KeyRecording.toWav(review.samples)
                val sound = catalogRepository.addSound(name, picture.id, wav)
                settingsRepository.update { it.copy(boardId = sound.id, bankId = sound.id) }
                onSaved()
            } catch (e: IOException) {
                logger.w("RecordViewModel", "Cannot save the recording", e)
                _state.value = RecordState.Review(
                    samples = review.samples,
                    presses = review.presses,
                    message = R.string.record_save_failed,
                )
            }
        }
    }

    private fun review(recording: ShortArray): RecordState {
        val samples = KeyRecording.removeRumble(recording)
        val hits = KeyRecording.findHits(samples)
        val bank = KeyRecording.buildBank(samples, hits)
            ?: return RecordState.Idle(R.string.record_no_hits)
        return RecordState.Review(bank, hits.count { !it.isRelease })
    }

    private companion object {
        const val QuietMs = 250L
    }
}
