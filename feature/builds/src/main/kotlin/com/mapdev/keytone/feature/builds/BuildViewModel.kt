package com.mapdev.keytone.feature.builds

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.mapdev.keytone.core.audio.BankSamples
import com.mapdev.keytone.core.audio.BuildRenderer
import com.mapdev.keytone.core.audio.KeyStroke
import com.mapdev.keytone.core.audio.RenderedBuild
import com.mapdev.keytone.core.audio.SaveBuild
import com.mapdev.keytone.core.audio.SoundCharacter
import com.mapdev.keytone.core.audio.SoundController
import com.mapdev.keytone.core.build3d.BuildPhotos
import com.mapdev.keytone.core.build3d.BuildStage
import com.mapdev.keytone.core.data.SharedBuildRepository
import com.mapdev.keytone.core.data.SoundCatalogRepository
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.NamedBuild
import com.mapdev.keytone.core.model.SoundCatalog
import dagger.hilt.android.lifecycle.HiltViewModel
import dev.sautao.productbase.core.common.log.Logger
import java.io.IOException
import javax.inject.Inject
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharedFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

enum class PublishState { Idle, Sending, Sent, Failed }

data class BuildState(
    val name: String = "",
    val build: KeyboardBuild = KeyboardBuild(),
    val character: SoundCharacter? = null,
    val isSaving: Boolean = false,
    val hasSaveError: Boolean = false,
    val publish: PublishState = PublishState.Idle,
)

@HiltViewModel
class BuildViewModel @Inject constructor(
    private val renderer: BuildRenderer,
    private val soundController: SoundController,
    private val catalogRepository: SoundCatalogRepository,
    private val saveBuild: SaveBuild,
    private val sharedBuilds: SharedBuildRepository,
    private val logger: Logger,
    val stage: BuildStage,
    val photos: BuildPhotos,
) : ViewModel() {
    val canPublish: Boolean = sharedBuilds.isAvailable
    val catalog: StateFlow<SoundCatalog> = catalogRepository.catalog
    val isPlaying: StateFlow<Boolean> = soundController.isDemoPlaying
    val strokes: SharedFlow<KeyStroke> = soundController.demoStrokes

    private val _state = MutableStateFlow<BuildState?>(null)
    val state: StateFlow<BuildState?> = _state.asStateFlow()

    private var openTarget: List<String?>? = null
    private var soundId: String? = null
    private var rendered: Pair<KeyboardBuild, RenderedBuild>? = null
    private var renderJob: Job? = null

    fun open(soundId: String?, code: String?, name: String, defaultName: String) {
        val target = listOf(soundId, code, name)
        if (openTarget == target) return
        close()
        openTarget = target
        val saved = catalogRepository.customSounds.value.firstOrNull { it.id == soundId }
        val build = saved?.build ?: code?.let(KeyboardBuild::fromCode) ?: KeyboardBuild()
        this.soundId = saved?.id
        _state.value = BuildState(
            name = saved?.name ?: name.ifBlank { defaultName },
            build = build,
        )
        renderJob = viewModelScope.launch { render(build) }
    }

    fun close(soundId: String?, code: String?, name: String) {
        if (openTarget == listOf(soundId, code, name)) close()
    }

    private fun close() {
        renderJob?.cancel()
        soundController.stopDemo()
        rendered = null
        soundId = null
        openTarget = null
        _state.value = null
    }

    fun setName(name: String) {
        _state.update { it?.copy(name = name, publish = PublishState.Idle) }
    }

    fun setBuild(build: KeyboardBuild) {
        if (_state.value?.build == build) return
        _state.update { it?.copy(build = build, publish = PublishState.Idle) }
        renderJob?.cancel()
        renderJob = viewModelScope.launch {
            delay(SettleMs)
            soundController.playRecording(render(build).bank, SoundController.PreviewText)
        }
    }

    fun toggleListen() {
        if (isPlaying.value) {
            soundController.stopDemo()
        } else {
            play { soundController.playRecording(it) }
        }
    }

    fun tap(code: String) = play { soundController.tapRecording(it, code) }

    fun playAssembly(steps: Int, intervalMs: Long) =
        play { soundController.playSteps(it, steps, intervalMs) }

    fun stop() {
        renderJob?.cancel()
        soundController.stopDemo()
    }

    fun save(onSaved: () -> Unit) {
        val current = _state.value ?: return
        val name = current.name.trim()
        if (current.isSaving || name.isEmpty()) return
        val replacedId = soundId
        stop()
        _state.value = current.copy(isSaving = true, hasSaveError = false)
        viewModelScope.launch {
            try {
                val sound = render(current.build)
                soundId = saveBuild(NamedBuild(name, current.build), sound, replacedId).id
                onSaved()
            } catch (error: IOException) {
                logger.w("BuildViewModel", "Cannot save the build", error)
                _state.update { it?.copy(hasSaveError = true) }
            } finally {
                _state.update { it?.copy(isSaving = false) }
            }
        }
    }

    fun publish() {
        val current = _state.value ?: return
        val named = NamedBuild(current.name.trim(), current.build)
        if (named.name.isEmpty() || current.publish == PublishState.Sending) return
        _state.value = current.copy(publish = PublishState.Sending)
        viewModelScope.launch {
            val result = try {
                sharedBuilds.publish(named)
                PublishState.Sent
            } catch (error: CancellationException) {
                throw error
            } catch (error: Exception) {
                logger.w("BuildViewModel", "Cannot publish the build", error)
                PublishState.Failed
            }
            _state.update {
                if (it?.publish == PublishState.Sending) it.copy(publish = result) else it
            }
        }
    }

    private fun play(action: (BankSamples) -> Unit) {
        val build = _state.value?.build ?: return
        renderJob?.cancel()
        renderJob = viewModelScope.launch { action(render(build).bank) }
    }

    private suspend fun render(build: KeyboardBuild): RenderedBuild {
        rendered?.let { (loadedBuild, sound) -> if (loadedBuild == build) return sound }
        val sound = renderer.render(build)
        rendered = build to sound
        _state.update { if (it?.build == build) it.copy(character = sound.character) else it }
        return sound
    }

    private companion object {
        const val SettleMs = 180L
    }
}
