package com.mapdev.keytone.feature.feed

import androidx.annotation.StringRes
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.mapdev.keytone.core.audio.BuildRenderer
import com.mapdev.keytone.core.audio.RenderedBuild
import com.mapdev.keytone.core.audio.SaveBuild
import com.mapdev.keytone.core.audio.SelectBoard
import com.mapdev.keytone.core.audio.SoundController
import com.mapdev.keytone.core.build3d.BuildPhotos
import com.mapdev.keytone.core.build3d.BuildStage
import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.data.CommunityRepository
import com.mapdev.keytone.core.data.SoundCatalogRepository
import com.mapdev.keytone.core.model.AppSettings
import com.mapdev.keytone.core.model.Board
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.SoundCatalog
import com.mapdev.keytone.core.model.SoundReview
import com.mapdev.keytone.core.model.SoundStats
import dagger.hilt.android.lifecycle.HiltViewModel
import dev.sautao.productbase.core.common.log.Logger
import java.io.IOException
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
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class ReviewsState(
    val reviews: List<SoundReview> = emptyList(),
    val isLoading: Boolean = true,
    val hasFailed: Boolean = false,
    val isSending: Boolean = false,
    @param:StringRes val message: Int? = null,
) {
    val mine: SoundReview? get() = reviews.firstOrNull(SoundReview::isMine)
}

@HiltViewModel
class FeedViewModel @Inject constructor(
    private val community: CommunityRepository,
    private val settingsRepository: AppSettingsRepository,
    private val soundController: SoundController,
    catalogRepository: SoundCatalogRepository,
    private val selectBoard: SelectBoard,
    private val saveBuild: SaveBuild,
    private val renderer: BuildRenderer,
    private val logger: Logger,
    val stage: BoardStage,
    val buildStage: BuildStage,
    val photos: BuildPhotos,
) : ViewModel() {
    val settings: StateFlow<AppSettings> = settingsRepository.settings
    val catalog: StateFlow<SoundCatalog> = catalogRepository.catalog
    val items: StateFlow<List<FeedItem>> =
        combine(catalogRepository.catalog, catalogRepository.customSounds, ::feedItems)
            .stateIn(
                viewModelScope,
                SharingStarted.Eagerly,
                feedItems(catalogRepository.catalog.value, catalogRepository.customSounds.value),
            )
    val isPlaying: StateFlow<Boolean> = soundController.isDemoPlaying
    val presses: StateFlow<Int> = soundController.demoPresses
    val isCommunityAvailable: Boolean get() = community.isAvailable

    private val _stats = MutableStateFlow<Map<String, SoundStats>>(emptyMap())
    val stats: StateFlow<Map<String, SoundStats>> = _stats.asStateFlow()

    private val _reviews = MutableStateFlow(ReviewsState())
    val reviews: StateFlow<ReviewsState> = _reviews.asStateFlow()

    private var reviewsJob: Job? = null
    private var playJob: Job? = null
    private var saveJob: Job? = null
    private var rendered: Pair<KeyboardBuild, RenderedBuild>? = null

    init {
        viewModelScope.launch {
            soundController.demoStrokes.collect {
                stage.play(it)
                buildStage.play(it)
            }
        }
    }

    fun play(bankId: String) {
        playJob?.cancel()
        soundController.previewBank(bankId, SoundController.DemoText)
    }

    fun play(build: KeyboardBuild) {
        playJob?.cancel()
        playJob = viewModelScope.launch { soundController.playRecording(render(build).bank) }
    }

    fun stop() {
        playJob?.cancel()
        soundController.stopDemo()
    }

    fun useBuild(item: FeedItem.Build) {
        if (saveJob?.isActive == true) return
        saveJob = viewModelScope.launch {
            val savedId = item.savedId
            if (savedId != null) {
                selectBoard(catalog.value.board(savedId))
                return@launch
            }
            try {
                saveBuild(item.named, render(item.named.build))
            } catch (error: IOException) {
                logger.w("FeedViewModel", "Cannot save the build", error)
            }
        }
    }

    private suspend fun render(build: KeyboardBuild): RenderedBuild {
        rendered?.let { (loadedBuild, sound) -> if (loadedBuild == build) return sound }
        return renderer.render(build).also { rendered = build to it }
    }

    fun selectBoard(board: Board, bankId: String) {
        viewModelScope.launch { selectBoard.invoke(board, bankId) }
    }

    fun showTyping(old: String, new: String) {
        stop()
        stage.type(TypedKeys.between(old, new))
    }

    fun loadStats(board: Board) {
        if (canShare(board) && board.id !in _stats.value) refreshStats(board.id)
    }

    fun toggleLike(item: FeedItem) {
        viewModelScope.launch {
            var isLiked = false
            settingsRepository.update {
                isLiked = item.id !in it.likedBoards
                it.copy(
                    likedBoards = if (isLiked) {
                        it.likedBoards + item.id
                    } else {
                        it.likedBoards - item.id
                    },
                )
            }
            val board = (item as? FeedItem.Sound)?.board
            if (board == null || !canShare(board)) return@launch
            _stats.update { all ->
                val current = all[board.id] ?: return@update all
                val likes = (current.likes + if (isLiked) 1 else -1).coerceAtLeast(0)
                all + (board.id to current.copy(likes = likes))
            }
            attempt { community.setLiked(board.id, isLiked) }
        }
    }

    fun openReviews(boardId: String) {
        reviewsJob?.cancel()
        _reviews.value = ReviewsState()
        reviewsJob = viewModelScope.launch {
            val isLoaded = attempt {
                val hidden = settingsRepository.settings.map { it.hiddenComments }
                community.reviews(boardId).combine(hidden) { reviews, hiddenKeys ->
                    reviews.filter {
                        SoundReview.hiddenKey(boardId, it.authorId) !in hiddenKeys
                    }
                }.collect { reviews ->
                    _reviews.update { it.copy(reviews = reviews, isLoading = false) }
                }
            }
            if (!isLoaded) _reviews.update { it.copy(isLoading = false, hasFailed = true) }
        }
    }

    fun closeReviews() {
        reviewsJob?.cancel()
    }

    fun sendReview(boardId: String, stars: Int, text: String, onSent: () -> Unit) =
        change(boardId, onSent) { community.sendReview(boardId, stars, text.trim()) }

    fun deleteReview(boardId: String) =
        change(boardId) { community.deleteReview(boardId) }

    fun reportReview(boardId: String, review: SoundReview) {
        viewModelScope.launch {
            val key = SoundReview.hiddenKey(boardId, review.authorId)
            settingsRepository.update { it.copy(hiddenComments = it.hiddenComments + key) }
            attempt { community.reportReview(boardId, review.authorId) }
        }
    }

    private fun change(boardId: String, onDone: () -> Unit = {}, action: suspend () -> Unit) {
        if (_reviews.value.isSending) return
        _reviews.update { it.copy(isSending = true, message = null) }
        viewModelScope.launch {
            val isDone = attempt(action)
            _reviews.update {
                it.copy(isSending = false, message = R.string.review_failed.takeUnless { isDone })
            }
            if (isDone) {
                onDone()
                refreshStats(boardId)
            }
        }
    }

    private fun canShare(board: Board) = community.isAvailable && !board.isCustom

    private fun refreshStats(boardId: String) {
        viewModelScope.launch {
            attempt {
                val stats = community.stats(boardId)
                _stats.update { it + (boardId to stats) }
            }
        }
    }

    private suspend fun attempt(action: suspend () -> Unit): Boolean = try {
        action()
        true
    } catch (error: CancellationException) {
        throw error
    } catch (error: Exception) {
        logger.w("FeedViewModel", "Community request failed", error)
        false
    }

    override fun onCleared() {
        stop()
        stage.destroy()
        buildStage.destroy()
    }
}
