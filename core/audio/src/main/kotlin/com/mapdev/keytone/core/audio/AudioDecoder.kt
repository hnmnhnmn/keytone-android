package com.mapdev.keytone.core.audio

import android.media.MediaCodec
import android.media.MediaDataSource
import android.media.MediaExtractor
import android.media.MediaFormat
import java.nio.ByteOrder

object AudioDecoder {
    private const val TimeoutUs = 10_000L

    fun decode(bytes: ByteArray, channels: Int, maxFrames: Int): ShortArray =
        decode(channels, maxFrames) { it.setDataSource(BytesSource(bytes)) }

    fun decode(
        channels: Int,
        maxFrames: Int,
        open: (MediaExtractor) -> Unit,
    ): ShortArray {
        val extractor = MediaExtractor()
        try {
            open(extractor)
            extractor.selectTrack(0)
            val format = extractor.getTrackFormat(0)
            val codec = MediaCodec.createDecoderByType(
                requireNotNull(format.getString(MediaFormat.KEY_MIME)),
            )
            try {
                codec.configure(format, null, null, 0)
                codec.start()
                val samples = ShortArray(maxFrames * channels)
                val written = drain(codec, extractor, samples, channels)
                return if (written == samples.size) samples else samples.copyOf(written)
            } finally {
                codec.release()
            }
        } finally {
            extractor.release()
        }
    }

    private fun drain(
        codec: MediaCodec,
        extractor: MediaExtractor,
        samples: ShortArray,
        channels: Int,
    ): Int {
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
                if (shorts.hasRemaining()) {
                    val output = codec.outputFormat
                    check(output.getInteger(MediaFormat.KEY_SAMPLE_RATE) == SampleRate)
                    val step = output.getInteger(MediaFormat.KEY_CHANNEL_COUNT)
                    if (step == channels) {
                        val count = minOf(shorts.remaining(), samples.size - written)
                        shorts.get(samples, written, count)
                        written += count
                    } else {
                        check(channels == 1) { "Expected $channels channels, got $step" }
                        for (at in 0 until shorts.remaining() step step) {
                            if (written < samples.size) samples[written++] = shorts.get(at)
                        }
                    }
                }
                codec.releaseOutputBuffer(index, false)
                if (info.flags and MediaCodec.BUFFER_FLAG_END_OF_STREAM != 0) break
            }
        }
        return written
    }

    private class BytesSource(private val bytes: ByteArray) : MediaDataSource() {
        override fun getSize(): Long = bytes.size.toLong()

        override fun readAt(position: Long, buffer: ByteArray, offset: Int, size: Int): Int {
            if (position >= bytes.size) return -1
            val count = minOf(size, bytes.size - position.toInt())
            bytes.copyInto(buffer, offset, position.toInt(), position.toInt() + count)
            return count
        }

        override fun close() = Unit
    }
}
