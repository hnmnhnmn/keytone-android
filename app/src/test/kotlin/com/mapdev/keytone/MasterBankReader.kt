package com.mapdev.keytone

import com.mapdev.keytone.core.audio.BankReader
import com.mapdev.keytone.core.audio.BankSamples
import com.mapdev.keytone.core.audio.WavReader
import com.mapdev.keytone.core.model.SoundBank
import java.io.File
import org.robolectric.annotation.Implementation
import org.robolectric.annotation.Implements

// Robolectric has no AAC decoder, so this test reads the uncompressed masters.
@Implements(BankReader::class)
class MasterBankReader {
    @Implementation
    fun read(id: String): BankSamples =
        WavReader.readBank(File("../sounds/audio/$id.wav").readBytes(), SoundBank.DefaultGain)
}
