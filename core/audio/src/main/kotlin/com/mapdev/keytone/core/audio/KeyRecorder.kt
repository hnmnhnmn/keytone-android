package com.mapdev.keytone.core.audio

import android.annotation.SuppressLint
import android.content.Context
import android.media.AudioFormat
import android.media.AudioManager
import android.media.AudioRecord
import android.media.MediaRecorder
import dagger.hilt.android.qualifiers.ApplicationContext
import javax.inject.Inject
import kotlin.math.abs
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.ensureActive
import kotlinx.coroutines.withContext

data class RecordingProgress(
    val presses: Int = 0,
    val fraction: Float = 0f,
    val levels: List<Float> = emptyList(),
)

class KeyRecorder @Inject constructor(
    @param:ApplicationContext private val context: Context,
) {
    @SuppressLint("MissingPermission")
    suspend fun record(
        shouldStop: () -> Boolean,
        onProgress: (RecordingProgress) -> Unit,
    ): ShortArray = withContext(Dispatchers.IO) {
        val minBytes = AudioRecord.getMinBufferSize(
            SampleRate,
            AudioFormat.CHANNEL_IN_MONO,
            AudioFormat.ENCODING_PCM_16BIT,
        )
        val recorder = AudioRecord(
            source(),
            SampleRate,
            AudioFormat.CHANNEL_IN_MONO,
            AudioFormat.ENCODING_PCM_16BIT,
            maxOf(minBytes, SampleRate),
        )
        try {
            check(recorder.state == AudioRecord.STATE_INITIALIZED) { "Microphone is unavailable" }
            recorder.startRecording()
            val samples = ShortArray(SampleRate * MaxSeconds)
            val levels = ArrayDeque<Float>()
            var size = 0
            var presses = 0
            var lastScan = 0
            while (size < samples.size && presses < KeyRecording.MaxPresses && !shouldStop()) {
                ensureActive()
                val chunk = minOf(ChunkFrames, samples.size - size)
                val read = recorder.read(samples, size, chunk)
                check(read > 0) { "Microphone read failed: $read" }
                var peak = 0
                for (i in size until size + read) peak = maxOf(peak, abs(samples[i].toInt()))
                size += read
                levels.addLast(peak / 32768f)
                if (levels.size > LevelCount) levels.removeFirst()
                if (size - lastScan >= ScanFrames) {
                    lastScan = size
                    presses = countPresses(samples.copyOf(size))
                }
                onProgress(
                    RecordingProgress(presses, size / samples.size.toFloat(), levels.toList()),
                )
            }
            samples.copyOf(size)
        } finally {
            recorder.release()
        }
    }

    private fun countPresses(samples: ShortArray): Int =
        KeyRecording.findHits(KeyRecording.removeRumble(samples)).count { !it.isRelease }

    private fun source(): Int {
        val manager = context.getSystemService(AudioManager::class.java)
        val hasRawInput = manager
            .getProperty(AudioManager.PROPERTY_SUPPORT_AUDIO_SOURCE_UNPROCESSED) == "true"
        return if (hasRawInput) {
            MediaRecorder.AudioSource.UNPROCESSED
        } else {
            MediaRecorder.AudioSource.VOICE_RECOGNITION
        }
    }

    companion object {
        const val LevelCount = 48
        private const val MaxSeconds = 20
        private const val ChunkFrames = SampleRate / 25
        private const val ScanFrames = SampleRate / 5
    }
}
