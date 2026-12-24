package com.mapdev.keytone.core.audio

import android.content.res.AssetManager
import com.mapdev.keytone.core.model.AmbienceLoop
import javax.inject.Inject

class AmbienceDecoder @Inject constructor() {
    fun decode(assets: AssetManager, loop: AmbienceLoop): LoopSamples {
        val startFrame = (loop.start * SampleRate).toInt()
        val frames = (loop.seconds * SampleRate).toInt()
        val samples = AudioDecoder.decode(channels = 2, maxFrames = startFrame + frames) { extractor ->
            assets.openFd("ambience/${loop.id}.m4a").use { file ->
                extractor.setDataSource(file.fileDescriptor, file.startOffset, file.length)
            }
        }
        val available = samples.size / 2 - startFrame
        check(available > SampleRate) { "Ambience ${loop.id} is too short" }
        return LoopSamples(loop.id, samples, startFrame, minOf(frames, available))
    }
}
