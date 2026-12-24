package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.model.BuildRecipes
import com.mapdev.keytone.core.model.CasePart
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.KeycapPart
import com.mapdev.keytone.core.model.MountPart
import com.mapdev.keytone.core.model.PlatePart
import java.io.File
import kotlin.math.abs
import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class BuildSoundTest {
    private fun source(id: String) =
        WavReader.readMono16(File("../data/src/main/assets/audio/$id.wav").readBytes())

    private fun render(build: KeyboardBuild) = BuildSound.render(source(build.switchId), build)

    private fun character(build: KeyboardBuild) = render(build).character

    @Test
    fun everyPartRendersWithoutClipping() {
        val builds = KeyboardBuild.SwitchIds.map { KeyboardBuild(switchId = it) } +
            CasePart.entries.map { KeyboardBuild(case = it, foam = 0) } +
            PlatePart.entries.map { KeyboardBuild(plate = it, mount = MountPart.Tray) } +
            KeycapPart.entries.map { KeyboardBuild(keycap = it) } +
            KeyboardBuild(low = 6, mid = 6, high = 6, foam = 0, lube = 0)
        builds.forEach { build ->
            val rendered = render(build)
            assertEquals(SampleRate / 10 * 16 + 1, rendered.samples.size)
            val peak = rendered.samples.maxOf { abs(it.toInt()) }
            assertTrue("$build peaks at $peak", peak in 12_000..28_500)
            assertTrue("$build", rendered.character.centerHz in 200.0..8_000.0)
        }
    }

    @Test
    fun sameBuildSoundsTheSame() {
        assertArrayEquals(render(KeyboardBuild()).samples, render(KeyboardBuild()).samples)
    }

    @Test
    fun partsMoveTheSoundTheWayTheyDoOnADesk() {
        val base = KeyboardBuild(foam = 2)
        fun center(build: KeyboardBuild) = character(build).centerHz
        assertTrue(
            center(base.copy(plate = PlatePart.Pom)) < center(base.copy(plate = PlatePart.Steel)),
        )
        assertTrue(
            center(base.copy(keycap = KeycapPart.PbtTall)) <
                center(base.copy(keycap = KeycapPart.PbtLow)),
        )
        assertTrue(center(base.copy(lube = 10)) < center(base.copy(lube = 0)))
        assertTrue(center(base.copy(low = 6, high = -6)) < center(base.copy(low = -6, high = 6)))
    }

    @Test
    fun recipesSoundLikeTheirNames() {
        fun brightness(name: String) =
            character(BuildRecipes.all.first { it.name == name }.build).brightness
        val thock = brightness("Deep Thock")
        val clack = brightness("Marble Clack")
        assertTrue("Deep Thock is at $thock", thock < 0.35f)
        assertTrue("Marble Clack is at $clack", clack > 0.65f)
    }

    @Test
    fun foamShortensTheRingOfEverySwitch() {
        KeyboardBuild.SwitchIds.forEach { id ->
            val hollow = character(KeyboardBuild(switchId = id, foam = 0)).decayMs
            val filled = character(KeyboardBuild(switchId = id, foam = 10)).decayMs
            assertTrue("$id: $filled ms with foam, $hollow ms without", filled < hollow)
        }
    }

    @Test
    fun hollowCasesRingInThePhysicalRange() {
        BuildAcoustics(KeyboardBuild(foam = 0)).resonances.forEach {
            assertTrue(it.frequency in 90.0..9_000.0)
            assertTrue(it.loss > 0 && it.gain > 0)
        }
    }
}
