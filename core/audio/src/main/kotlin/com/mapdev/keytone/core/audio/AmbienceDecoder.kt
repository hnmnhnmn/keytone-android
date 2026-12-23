package com.mapdev.keytone.core.audio

import android.content.res.AssetManager
import android.media.MediaCodec
import android.media.MediaExtractor
import android.media.MediaFormat
import com.mapdev.keytone.core.model.AmbienceLoop
import java.nio.ByteOrder
import javax.inject.Inject

class AmbienceDecoder @Inject constructor() {
    fun decode(assets: AssetManager, loop: AmbienceLoop): LoopSamples {
        val extractor = MediaExtractor()
        try {
            assets.openFd("ambience/${loop.id}.m4a").use { file ->
                extractor.setDataSource(file.fileDescriptor, file.startOffset, file.length)
            }
            extractor.selectTrack(0)
            val format = extractor.getTrackFormat(0)
            val codec = MediaCodec.createDecoderByType(
                requireNotNull(format.getString(MediaFormat.KEY_MIME)),
            )
            val startFrame = (loop.start * SampleRate).toInt()
            val frames = (loop.seconds * SampleRate).toInt()
            val samples = ShortArray((startFrame + frames) * 2)
            try {
                codec.configure(format, null, null, 0)
                codec.start()
                val written = drain(codec, extractor, samples)
                val available = written / 2 - startFrame
                check(available > SampleRate) { "Ambience ${loop.id} is too short" }
                return LoopSamples(loop.id, samples, startFrame, minOf(frames, available))
            } finally {
                codec.release()
            }
        } finally {
            extractor.release()
        }
    }

    private fun drain(codec: MediaCodec, extractor: MediaExtractor, samples: ShortArray): Int {
        val info = MediaCodec.BufferInfo()
        var inputDone = false
        var written = 0
        while (written < samples.size) {
            if (!inputDone) {
                val index = codec.dequeueInputBuffer(TimeoutUs)
                if (index >= 0) {
                    val size = extractor.readSampleData(requireNotNull(codec.getInputBuffer(index)), 0)
                    if (size < 0) {
                        codec.queueInputBuffer(index, 0, 0, 0, MediaCodec.BUFFER_FLAG_END_OF_STREAM)
                        inputDone = true
                    } else {
                        codec.queueInputBuffer(index, 0, size, extractor.sampleTime, 0)
                        extractor.advance()
                    }
                }
            }
            val index = codec.dequeueOutputBuffer(info, TimeoutUs)
            if (index >= 0) {
                val buffer = requireNotNull(codec.getOutputBuffer(index))
                    .order(ByteOrder.nativeOrder())
                buffer.position(info.offset).limit(info.offset + info.size)
                val shorts = buffer.asShortBuffer()
                val count = minOf(shorts.remaining(), samples.size - written)
                shorts.get(samples, written, count)
                written += count
                codec.releaseOutputBuffer(index, false)
                if (info.flags and MediaCodec.BUFFER_FLAG_END_OF_STREAM != 0) break
            }
        }
        return written
    }

    private companion object {
        const val TimeoutUs = 10_000L
    }
}
