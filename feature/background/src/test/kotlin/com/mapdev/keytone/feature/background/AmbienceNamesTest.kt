package com.mapdev.keytone.feature.background

import com.mapdev.keytone.core.model.AmbienceLoop
import java.io.File
import org.junit.Assert.assertEquals
import org.junit.Test

class AmbienceNamesTest {
    @Test
    fun everyLoopHasItsOwnName() {
        val index = File("../../core/data/src/main/assets/ambience/index.json")
        val loops = AmbienceLoop.parseList(index.readText())
        assertEquals(loops.size, loops.map { ambienceName(it.id) }.distinct().size)
    }
}
