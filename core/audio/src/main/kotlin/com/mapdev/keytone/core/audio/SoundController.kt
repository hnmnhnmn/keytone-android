package com.mapdev.keytone.core.audio

import android.content.Context
import android.media.AudioManager
import android.util.LruCache
import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.data.SoundCatalogRepository
import com.mapdev.keytone.core.model.AppSettings
import dagger.hilt.android.qualifiers.ApplicationContext
import dev.sautao.productbase.core.common.log.Logger
import javax.inject.Inject
import javax.inject.Singleton
import kotlin.random.Random
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancelAndJoin
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asSharedFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.emitAll
import kotlinx.coroutines.flow.filterNotNull
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

data class KeyStroke(val code: String, val isDown: Boolean)

@Singleton
class SoundController @Inject constructor(
    @param:ApplicationContext private val context: Context,
    private val engine: SoundEngine,
    private val catalogRepository: SoundCatalogRepository,
    private val bankReader: BankReader,
    private val ambienceDecoder: AmbienceDecoder,
    private val logger: Logger,
    settingsRepository: AppSettingsRepository,
) {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Default)
    private val audioManager = context.getSystemService(AudioManager::class.java)
    private val banks = LruCache<String, BankSamples>(4)
    private val loadedBank = MutableStateFlow<String?>(null)
    private var demoJob: Job? = null
    @Volatile private var currentBank: BankSamples? = null
    private val settings: StateFlow<AppSettings?> = flow {
        settingsRepository.awaitLoaded()
        emitAll(settingsRepository.settings)
    }.stateIn(scope, SharingStarted.Eagerly, null)

    private val _isDemoPlaying = MutableStateFlow(false)
    val isDemoPlaying = _isDemoPlaying.asStateFlow()

    private val _demoPresses = MutableStateFlow(0)
    val demoPresses = _demoPresses.asStateFlow()

    private val _demoStrokes = MutableSharedFlow<KeyStroke>(extraBufferCapacity = 16)
    val demoStrokes = _demoStrokes.asSharedFlow()

    init {
        scope.launch {
            settings.filterNotNull().collect {
                engine.setVolume(it.volume)
                engine.setAmbience(
                    volume = if (it.soundEnabled) it.ambienceVolume else 0f,
                    always = !it.ambienceOnlyTyping && it.soundEnabled,
                )
            }
        }
        scope.launch(Dispatchers.IO) {
            settings.filterNotNull().map { it.bankId }.distinctUntilChanged().collectLatest { id ->
                runCatching { loadBank(id) }
                    .onSuccess {
                        currentBank = it
                        engine.setBank(it)
                        loadedBank.value = id
                    }
                    .onFailure { logger.w("SoundController", "Cannot load bank $id", it) }
            }
        }
        scope.launch(Dispatchers.IO) {
            settings.filterNotNull().map { it.ambienceId }.distinctUntilChanged().collectLatest { id ->
                val loop = catalogRepository.ambience.firstOrNull { it.id == id }
                engine.setLoop(null)
                if (loop != null) {
                    runCatching { ambienceDecoder.decode(context.assets, loop) }
                        .onSuccess(engine::setLoop)
                        .onFailure { logger.w("SoundController", "Cannot load ambience $id", it) }
                }
            }
        }
    }

    fun warmUp() {
        if (canPlay()) engine.warmUp()
    }

    fun press(key: KeySound, up: Boolean) {
        val current = settings.value ?: return
        if (!canPlay() || (up && !current.releaseSounds)) return
        engine.press(key, up)
    }

    fun holdAmbience(held: Boolean) =
        engine.holdAmbience(held && settings.value?.let(::isSilenced) != true)

    fun previewAmbience() = engine.previewAmbience()

    fun playDemo(bankId: String, text: String = PreviewText) = startDemo {
        loadedBank.first { it == bankId }
        typeOut(text)
    }

    fun previewBank(bankId: String, text: String = PreviewText) = startDemo {
        val samples = withContext(Dispatchers.IO) {
            runCatching { loadBank(bankId) }
                .onFailure { logger.w("SoundController", "Cannot load bank $bankId", it) }
                .getOrNull()
        }
        if (samples != null) playWith(samples) { typeOut(text) }
    }

    fun playRecording(bank: BankSamples, text: String = DemoText) = startDemo {
        playWith(bank) { typeOut(text) }
    }

    fun playSteps(bank: BankSamples, count: Int, intervalMs: Long) = startDemo {
        playWith(bank) {
            engine.warmUp()
            repeat(count) {
                delay(intervalMs)
                engine.press(KeyMap.sound(KeyMap.codeForChar(' ')), up = false)
            }
        }
    }

    fun tapRecording(bank: BankSamples, code: String) = startDemo(isShown = false) {
        playWith(bank) {
            engine.warmUp()
            val key = KeyMap.sound(code)
            engine.press(key, up = false)
            delay(TapMs)
            if (settings.value?.releaseSounds == true) engine.press(key, up = true)
        }
    }

    private suspend fun playWith(samples: BankSamples, play: suspend () -> Unit) {
        try {
            engine.setBank(samples)
            play()
            delay(TailMs)
        } finally {
            currentBank?.let(engine::setBank)
        }
    }

    private suspend fun typeOut(text: String) {
        engine.warmUp()
        delay(WarmUpMs)
        text.forEach { char ->
            val code = KeyMap.codeForChar(char)
            val key = KeyMap.sound(code)
            engine.press(key, up = false)
            _demoPresses.value++
            _demoStrokes.tryEmit(KeyStroke(code, isDown = true))
            try {
                delay(Random.nextLong(40, 65))
            } finally {
                _demoStrokes.tryEmit(KeyStroke(code, isDown = false))
            }
            if (settings.value?.releaseSounds == true) engine.press(key, up = true)
            delay(Random.nextLong(45, 95))
        }
    }

    private fun startDemo(isShown: Boolean = true, play: suspend () -> Unit) {
        val previous = demoJob
        demoJob = scope.launch {
            try {
                previous?.cancelAndJoin()
                _isDemoPlaying.value = isShown
                play()
            } finally {
                if (demoJob == coroutineContext[Job]) _isDemoPlaying.value = false
            }
        }
    }

    fun toggleDemo() {
        if (_isDemoPlaying.value) {
            stopDemo()
        } else {
            settings.value?.let { playDemo(it.bankId, DemoText) }
        }
    }

    fun stopDemo() {
        demoJob?.cancel()
        _isDemoPlaying.value = false
    }

    private fun canPlay(): Boolean {
        val current = settings.value ?: return false
        return current.soundEnabled && !isSilenced(current)
    }

    private fun isSilenced(settings: AppSettings): Boolean =
        settings.muteWhenSilent && audioManager.ringerMode == AudioManager.RINGER_MODE_SILENT

    private fun loadBank(id: String): BankSamples {
        banks[id]?.let { return it }
        return bankReader.read(id).also { banks.put(id, it) }
    }

    companion object {
        private const val WarmUpMs = 120L
        private const val TailMs = 150L
        private const val TapMs = 90L
        const val PreviewText = "hello world"
        const val DemoText = "the quick brown fox jumps over the lazy dog\n"
    }
}
