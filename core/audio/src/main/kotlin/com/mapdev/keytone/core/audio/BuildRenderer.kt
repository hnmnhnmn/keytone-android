package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.model.KeyboardBuild
import javax.inject.Inject
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class BuildRenderer @Inject constructor(
    private val bankReader: BankReader,
) {
    @Volatile private var source: Pair<String, ShortArray>? = null

    suspend fun render(build: KeyboardBuild): RenderedBuild = withContext(Dispatchers.Default) {
        BuildSound.render(readSwitch(build.switchId), build)
    }

    private suspend fun readSwitch(id: String): ShortArray {
        source?.let { (loadedId, samples) -> if (loadedId == id) return samples }
        val samples = withContext(Dispatchers.IO) {
            bankReader.read(id).samples
        }
        source = id to samples
        return samples
    }
}
