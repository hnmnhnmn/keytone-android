package com.mapdev.keytone.core.audio

import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioManager
import android.media.AudioTrack
import android.os.Process
import android.os.SystemClock
import dagger.hilt.android.qualifiers.ApplicationContext
import dev.sautao.productbase.core.common.log.Logger
import java.util.concurrent.locks.ReentrantLock
import javax.inject.Inject
import javax.inject.Singleton
import kotlin.concurrent.thread
import kotlin.concurrent.withLock

@Singleton
class SoundEngine @Inject constructor(
    @param:ApplicationContext private val context: Context,
    private val logger: Logger,
) {
    private val audioManager = context.getSystemService(AudioManager::class.java)
    private val outputRate = audioManager
        .getProperty(AudioManager.PROPERTY_OUTPUT_SAMPLE_RATE)?.toIntOrNull() ?: 48_000
    private val burst = (
        audioManager.getProperty(AudioManager.PROPERTY_OUTPUT_FRAMES_PER_BUFFER)
            ?.toIntOrNull() ?: 192
        ).coerceIn(64, 960)
    private val renderer = SoundRenderer(outputRate)
    private val lock = ReentrantLock()
    private val wake = lock.newCondition()

    @Volatile
    private var lastActivity = 0L

    @Volatile
    private var lastKey = 0L

    @Volatile
    private var ambienceAlways = false

    @Volatile
    private var ambienceHeld = false

    @Volatile
    private var bank: BankSamples? = null

    private var running = false

    fun setBank(value: BankSamples) {
        bank = value
    }

    fun setVolume(value: Float) {
        renderer.volume = value
    }

    fun setAmbience(volume: Float, always: Boolean) {
        renderer.loopVolume = volume
        ambienceAlways = always
        if (ambienceHeld && always) wakeUp()
    }

    fun setLoop(loop: LoopSamples?) {
        renderer.loop = loop
        if (loop != null && ambienceHeld && ambienceAlways) wakeUp()
    }

    fun holdAmbience(held: Boolean) {
        ambienceHeld = held
        if (held && ambienceAlways && renderer.loop != null) wakeUp()
    }

    fun previewAmbience() {
        lastKey = SystemClock.elapsedRealtime()
        wakeUp()
    }

    fun warmUp() = wakeUp()

    fun press(key: KeySound, up: Boolean) {
        val samples = bank ?: return
        lastKey = SystemClock.elapsedRealtime()
        renderer.press(samples, key, up)
        wakeUp()
    }

    private fun wakeUp() {
        lastActivity = SystemClock.elapsedRealtime()
        lock.withLock {
            if (!running) {
                running = true
                thread(name = "KeytoneAudio", isDaemon = true) { runLoop() }
            }
            wake.signal()
        }
    }

    private fun runLoop() {
        Process.setThreadPriority(Process.THREAD_PRIORITY_URGENT_AUDIO)
        val buffer = FloatArray(burst * 2)
        var track: AudioTrack? = null
        try {
            track = createTrack()
            while (true) {
                track.play()
                playUntilIdle(track, buffer)
                track.pause()
                track.flush()
                lock.withLock {
                    while (isIdle()) wake.await()
                }
            }
        } catch (error: Exception) {
            logger.w("SoundEngine", "Audio output stopped", error)
        } finally {
            track?.release()
            lock.withLock { running = false }
        }
    }

    private fun playUntilIdle(track: AudioTrack, buffer: FloatArray) {
        while (!isIdle()) {
            val now = SystemClock.elapsedRealtime()
            val held = ambienceHeld && ambienceAlways
            renderer.loopPlaying = held || now - lastKey < AmbienceTailMs
            if (held || !renderer.isSilent) lastActivity = now
            renderer.render(buffer, burst)
            val written = track.write(buffer, 0, buffer.size, AudioTrack.WRITE_BLOCKING)
            check(written >= 0) { "AudioTrack write failed: $written" }
        }
    }

    private fun isIdle(): Boolean = SystemClock.elapsedRealtime() - lastActivity > IdleMs

    private fun createTrack(): AudioTrack {
        val format = AudioFormat.Builder()
            .setEncoding(AudioFormat.ENCODING_PCM_FLOAT)
            .setSampleRate(outputRate)
            .setChannelMask(AudioFormat.CHANNEL_OUT_STEREO)
            .build()
        val frameBytes = 2 * Float.SIZE_BYTES
        val minBytes = AudioTrack.getMinBufferSize(
            outputRate,
            AudioFormat.CHANNEL_OUT_STEREO,
            AudioFormat.ENCODING_PCM_FLOAT,
        )
        val track = AudioTrack.Builder()
            .setAudioAttributes(
                AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_MEDIA)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build(),
            )
            .setAudioFormat(format)
            .setPerformanceMode(AudioTrack.PERFORMANCE_MODE_LOW_LATENCY)
            .setBufferSizeInBytes(maxOf(minBytes, burst * 4 * frameBytes))
            .setTransferMode(AudioTrack.MODE_STREAM)
            .build()
        track.setBufferSizeInFrames(burst * 3)
        return track
    }

    private companion object {
        const val AmbienceTailMs = 5_000L
        const val IdleMs = 30_000L
    }
}
