package com.mapdev.keytone.core.audio

import java.nio.ByteBuffer
import java.nio.ByteOrder

object WavReader {
    fun isWav(bytes: ByteArray): Boolean =
        bytes.size > 12 && ByteBuffer.wrap(bytes).order(ByteOrder.LITTLE_ENDIAN).getInt(0) == Riff

    fun readBank(bytes: ByteArray, gain: Float): BankSamples {
        val samples = read16(bytes)
        val isStereo = ByteBuffer.wrap(bytes).order(ByteOrder.LITTLE_ENDIAN).getShort(22) == 2.toShort()
        return BankSamples(samples, gain, if (isStereo) BankLayout.Built else BankLayout.Recorded)
    }

    fun read16(bytes: ByteArray): ShortArray {
        val buffer = ByteBuffer.wrap(bytes).order(ByteOrder.LITTLE_ENDIAN)
        require(isWav(bytes)) { "Not a WAV file" }
        var offset = 12
        while (offset + 8 <= bytes.size) {
            val id = buffer.getInt(offset)
            val size = buffer.getInt(offset + 4)
            if (id == Data) {
                val count = minOf(size, bytes.size - offset - 8) / 2
                val samples = ShortArray(count)
                buffer.position(offset + 8)
                buffer.asShortBuffer().get(samples)
                return samples
            }
            offset += 8 + size + (size and 1)
        }
        error("WAV file has no data chunk")
    }

    private const val Riff = 0x46464952
    private const val Data = 0x61746164
}
