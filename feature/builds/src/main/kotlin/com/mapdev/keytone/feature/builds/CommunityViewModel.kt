package com.mapdev.keytone.feature.builds

import androidx.annotation.StringRes
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.mapdev.keytone.core.audio.BuildRenderer
import com.mapdev.keytone.core.audio.SoundController
import com.mapdev.keytone.core.build3d.BuildPhotos
import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.data.SharedBuildRepository
import com.mapdev.keytone.core.data.SoundCatalogRepository
import com.mapdev.keytone.core.model.CustomSound
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.SharedBuild
import com.mapdev.keytone.core.model.SoundCatalog
import dagger.hilt.android.lifecycle.HiltViewModel
import dev.sautao.productbase.core.common.log.Logger
import javax.inject.Inject
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Job
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

@HiltViewModel
class CommunityViewModel @Inject constructor(
    private val sharedBuilds: SharedBuildRepository,
    private val settingsRepository: AppSettingsRepository,
    private val soundController: SoundController,
    private val renderer: BuildRenderer,
    private val logger: Logger,
    val photos: BuildPhotos,
    catalogRepository: SoundCatalogRepository,
) : ViewModel() {
    val isAvailable: Boolean = sharedBuilds.isAvailable
    val catalog: StateFlow<SoundCatalog> = catalogRepository.catalog
    val myBuilds: StateFlow<List<CustomSound>> = catalogRepository.customSounds
        .map { sounds -> sounds.filter { it.build != null } }
        .stateIn(viewModelScope, SharingStarted.Eagerly, emptyList())
    val builds: StateFlow<List<SharedBuild>?> =
        combine(sharedBuilds.builds, settingsRepository.settings) { builds, settings ->
            builds?.filter { it.hiddenKey !in settings.hiddenComments }
        }.stateIn(viewModelScope, SharingStarted.Eagerly, null)

    val hasMore: StateFlow<Boolean> = sharedBuilds.hasMore

    private val _message = MutableStateFlow<Int?>(null)
    val message: StateFlow<Int?> = _message.asStateFlow()

    private val listeningId = MutableStateFlow<String?>(null)
    val playingId: StateFlow<String?> =
        combine(listeningId, soundController.isDemoPlaying) { id, isPlaying ->
            id.takeIf { isPlaying }
        }.stateIn(viewModelScope, SharingStarted.Eagerly, null)

    private var loadJob: Job? = null
    private var listenJob: Job? = null

    fun refresh() = load(sharedBuilds::refresh)

    fun loadMore() = load(sharedBuilds::loadMore)

    fun retry() = if (builds.value == null) refresh() else loadMore()

    private fun load(action: suspend () -> Unit) {
        if (!isAvailable || loadJob?.isActive == true) return
        loadJob = viewModelScope.launch {
            _message.value = null
            attempt(R.string.community_failed, action)
        }
    }

    fun toggleListen(id: String, build: KeyboardBuild) {
        listenJob?.cancel()
        if (playingId.value == id) {
            soundController.stopDemo()
            return
        }
        listenJob = viewModelScope.launch {
            val bank = renderer.render(build).bank
            listeningId.value = id
            soundController.playRecording(bank)
        }
    }

    fun stopListening() {
        listenJob?.cancel()
        if (playingId.value != null) soundController.stopDemo()
    }

    fun remove(build: SharedBuild) {
        viewModelScope.launch {
            attempt(R.string.community_change_failed) { sharedBuilds.remove(build.id) }
        }
    }

    fun report(build: SharedBuild) {
        viewModelScope.launch {
            settingsRepository.update {
                it.copy(hiddenComments = it.hiddenComments + build.hiddenKey)
            }
            attempt(R.string.community_change_failed) { sharedBuilds.report(build.id) }
        }
    }

    private suspend fun attempt(@StringRes failure: Int, action: suspend () -> Unit) {
        try {
            action()
        } catch (error: CancellationException) {
            throw error
        } catch (error: Exception) {
            logger.w("CommunityViewModel", "Community request failed", error)
            _message.value = failure
        }
    }
}
