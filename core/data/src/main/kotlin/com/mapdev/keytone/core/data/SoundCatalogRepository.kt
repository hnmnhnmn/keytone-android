package com.mapdev.keytone.core.data

import android.content.Context
import com.mapdev.keytone.core.model.AmbienceLoop
import com.mapdev.keytone.core.model.CustomSound
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.SoundCatalog
import dagger.hilt.android.qualifiers.ApplicationContext
import dev.sautao.productbase.core.common.log.Logger
import java.io.File
import java.io.IOException
import javax.inject.Inject
import javax.inject.Singleton
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext
import kotlinx.serialization.json.Json

@Singleton
class SoundCatalogRepository @Inject constructor(
    @param:ApplicationContext private val context: Context,
    private val logger: Logger,
) {
    private val base by lazy { SoundCatalog.parse(readText("catalog.json")) }
    private val folder = File(context.filesDir, "sounds")
    private val index = File(folder, "index.json")
    private val json = Json { ignoreUnknownKeys = true }
    private val mutex = Mutex()
    private val _customSounds = MutableStateFlow(readIndex())
    val customSounds: StateFlow<List<CustomSound>> = _customSounds.asStateFlow()

    private val _catalog by lazy { MutableStateFlow(base.withCustomSounds(customSounds.value)) }
    val catalog: StateFlow<SoundCatalog> by lazy { _catalog.asStateFlow() }

    val ambience: List<AmbienceLoop> by lazy {
        AmbienceLoop.parseList(readText("ambience/index.json"))
    }

    fun readBank(id: String): ByteArray =
        if (CustomSound.isCustom(id)) {
            soundFile(id).readBytes()
        } else {
            context.assets.open("audio/$id.wav").use { it.readBytes() }
        }

    suspend fun addSound(name: String, picture: String, wav: ByteArray): CustomSound {
        val sound = CustomSound(CustomSound.newId(), name, picture)
        edit { sounds ->
            soundFile(sound.id).writeBytes(wav)
            listOf(sound) + sounds
        }
        return sound
    }

    suspend fun saveBuild(
        name: String,
        build: KeyboardBuild,
        wav: ByteArray,
        replacedId: String? = null,
    ): CustomSound {
        val sound = CustomSound(CustomSound.newId(), name, KeyboardBuild.Picture, build)
        edit { sounds ->
            soundFile(sound.id).writeBytes(wav)
            if (sounds.any { it.id == replacedId }) {
                sounds.map { if (it.id == replacedId) sound else it }
            } else {
                listOf(sound) + sounds
            }
        }
        return sound
    }

    suspend fun renameSound(id: String, name: String) = edit { sounds ->
        sounds.map { if (it.id == id) it.copy(name = name) else it }
    }

    suspend fun deleteSound(id: String) {
        edit { sounds -> sounds.filterNot { it.id == id } }
        withContext(Dispatchers.IO) { soundFile(id).delete() }
    }

    private suspend fun edit(transform: (List<CustomSound>) -> List<CustomSound>) =
        withContext(Dispatchers.IO) {
            mutex.withLock {
                folder.mkdirs()
                val sounds = transform(customSounds.value)
                val draft = File(folder, "index.json.new")
                draft.writeText(json.encodeToString(sounds))
                if (!draft.renameTo(index)) throw IOException("Cannot save the sound list")
                _customSounds.value = sounds
                _catalog.value = base.withCustomSounds(sounds)
            }
        }

    private fun readIndex(): List<CustomSound> {
        if (!index.exists()) return emptyList()
        return runCatching { json.decodeFromString<List<CustomSound>>(index.readText()) }
            .onFailure { logger.w("SoundCatalogRepository", "Cannot read the sound list", it) }
            .getOrDefault(emptyList())
            .filter { soundFile(it.id).exists() }
    }

    private fun soundFile(id: String) = File(folder, "$id.wav")

    private fun readText(path: String): String =
        context.assets.open(path).bufferedReader().use { it.readText() }
}
