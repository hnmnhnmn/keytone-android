package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.model.BoardLayout
import com.mapdev.keytone.core.model.BuildRecipes
import com.mapdev.keytone.core.model.CapMaterial
import com.mapdev.keytone.core.model.CapProfile
import com.mapdev.keytone.core.model.CasePart
import com.mapdev.keytone.core.model.DeskPart
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.MountPart
import com.mapdev.keytone.core.model.PlatePart
import com.mapdev.keytone.core.model.WeightPart
import java.io.File
import kotlin.math.abs
import kotlin.math.pow
import kotlin.random.Random
import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class BuildSoundTest {
    private fun source(id: String) =
        WavReader.read16(File("../../sounds/audio/$id.wav").readBytes())

    private fun render(build: KeyboardBuild) = BuildSound.render(source(build.switchId), build)

    private fun character(build: KeyboardBuild) = render(build).character

    private fun power(bank: BankSamples, slice: Int, side: Int = 0): List<Double> {
        val frames = bank.layout.sliceFrames
        return List(frames) { bank.samples[(slice * frames + it) * 2 + side].toDouble().pow(2) }
    }

    private fun tail(build: KeyboardBuild, slice: Int = 1): Double {
        val power = power(render(build).bank, slice)
        val peak = power.indices.maxBy { power[it] }
        return power.drop(peak + SampleRate / 100).sum() / power.sum()
    }

    @Test
    fun everyPartRendersWithoutClipping() {
        val builds = KeyboardBuild.SwitchIds.map { KeyboardBuild(switchId = it) } +
            CasePart.entries.map { KeyboardBuild(case = it, foam = 0) } +
            PlatePart.entries.map { KeyboardBuild(plate = it, mount = MountPart.Tray) } +
            CapMaterial.entries.map { KeyboardBuild(capMaterial = it) } +
            CapProfile.entries.map { KeyboardBuild(profile = it) } +
            BoardLayout.entries.map { KeyboardBuild(layout = it) } +
            MountPart.entries.map { KeyboardBuild(mount = it, foam = 0) } +
            DeskPart.entries.map { KeyboardBuild(desk = it, mount = MountPart.Tray) } +
            BuildRecipes.all.map { it.named.build } +
            KeyboardBuild(
                low = 6, lowMid = 6, mid = 6, highMid = 6, high = 6,
                foam = 0, lube = 0, stabilizers = 0, room = 10, force = 10,
            ) +
            KeyboardBuild(foam = 10, plateFoam = 10, lube = 10, force = 0, tape = 3)
        builds.forEach { build ->
            val rendered = render(build)
            assertEquals((BankLayout.Built.sliceFrames * 39 + 1) * 2, rendered.samples.size)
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
            center(base.copy(profile = CapProfile.Sa)) <
                center(base.copy(profile = CapProfile.Low)),
        )
        assertTrue(center(base.copy(lube = 10)) < center(base.copy(lube = 0)))
        assertTrue(center(base.copy(low = 6, high = -6)) < center(base.copy(low = -6, high = 6)))
    }

    @Test
    fun everyOptionChangesTheSound() {
        val base = KeyboardBuild(foam = 2)
        val sound = render(base).samples
        listOf(
            base.copy(spring = 80),
            base.copy(film = true),
            base.copy(stabilizers = 0),
            base.copy(layout = BoardLayout.Full),
            base.copy(caseWall = 12),
            base.copy(weight = WeightPart.Brass),
            base.copy(angle = 12),
            base.copy(plateThickness = 30),
            base.copy(flexCuts = true),
            base.copy(pcbThickness = 8),
            base.copy(tape = 3),
            base.copy(plateFoam = 10),
            base.copy(switchSheet = true),
            base.copy(capWall = 20),
            base.copy(force = 10),
            base.copy(desk = DeskPart.Wood),
            base.copy(room = 10),
            base.copy(lowMid = 3),
            base.copy(highMid = 3),
        ).forEach { build ->
            val other = render(build).samples
            val change = sound.indices.sumOf { abs(sound[it] - other[it]).toDouble() } /
                sound.sumOf { abs(it.toInt()).toDouble() }
            assertTrue("$build changes the sound by $change", change > 0.01)
        }
    }

    @Test
    fun looksDoNotChangeTheSound() {
        val painted = KeyboardBuild(caseColor = 3, capColor = 4, light = 2, blankCaps = true)
        assertArrayEquals(render(KeyboardBuild()).samples, render(painted).samples)
    }

    @Test
    fun detailsBehaveLikeTheRealMods() {
        val base = KeyboardBuild(foam = 0)
        fun center(build: KeyboardBuild) = character(build).centerHz
        assertTrue(tail(base.copy(plateFoam = 10)) < tail(base))
        assertTrue(tail(base.copy(room = 10)) > tail(base))
        assertTrue(tail(base.copy(stabilizers = 0), slice = 36) > tail(base, slice = 36))
        assertTrue(center(base.copy(tape = 3)) < center(base))
        assertTrue(center(base.copy(force = 10)) > center(base.copy(force = 0)))
        assertTrue(center(base.copy(desk = DeskPart.Glass)) > center(base.copy(desk = DeskPart.Wood)))
    }

    @Test
    fun softPartsThockAndHardPartsClack() {
        val thock = character(
            KeyboardBuild(
                switchId = "kbs-holypanda",
                film = true,
                stabilizers = 10,
                case = CasePart.Polycarbonate,
                caseWall = 6,
                weight = WeightPart.Brass,
                plate = PlatePart.Pom,
                profile = CapProfile.Sa,
                capWall = 18,
                foam = 3,
                lube = 9,
                low = 2,
                lowMid = 1,
                highMid = -1,
                high = -2,
            ),
        ).brightness
        val clack = character(
            KeyboardBuild(
                plate = PlatePart.CarbonFiber,
                mount = MountPart.Top,
                capMaterial = CapMaterial.Abs,
                foam = 2,
                lube = 4,
                highMid = 1,
                high = 1,
            ),
        ).brightness
        assertTrue("The soft build is at $thock", thock < 0.35f)
        assertTrue("The hard build is at $clack", clack > 0.65f)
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
    fun everyBoardRingsInThePhysicalRange() {
        BuildRecipes.all.map { it.named.build }.plus(KeyboardBuild(foam = 0)).forEach { build ->
            val acoustics = BuildAcoustics(build)
            acoustics.resonances.forEach {
                assertTrue(it.frequency in 90.0..9_000.0)
                assertTrue(it.loss > 0 && it.gain > 0)
            }
            assertTrue(acoustics.board.modes.size > 10)
            acoustics.board.modes.forEach { assertTrue("$build ${it.loss}", it.loss in 0.005..1.5) }
        }
    }

    @Test
    fun eigenvectorsSolveTheMatrix() {
        val random = Random(1)
        val matrix = Array(20) { DoubleArray(20) }
        for (i in 0 until 20) for (j in 0..i) {
            matrix[i][j] = random.nextDouble(-1.0, 1.0)
            matrix[j][i] = matrix[i][j]
        }
        val eigen = SymmetricEigen(matrix)
        eigen.vectors.forEachIndexed { index, vector ->
            assertEquals(1.0, vector.sumOf { it * it }, 1e-9)
            for (row in 0 until 20) {
                val product = (0 until 20).sumOf { matrix[row][it] * vector[it] }
                assertEquals(eigen.values[index] * vector[row], product, 1e-6)
            }
        }
    }

    @Test
    fun mountChangesTheNotesOfTheSamePlateAndCase() {
        fun notes(mount: MountPart) =
            BoardModes(KeyboardBuild(mount = mount, foam = 0)).modes.map { it.frequency }.sorted()
        val gasket = notes(MountPart.Gasket)
        val sandwich = notes(MountPart.Sandwich)
        assertTrue(gasket.zip(sandwich).any { (soft, stiff) -> stiff > soft * 1.1 })
    }

    @Test
    fun harderHitsAreLouderAndBrighter() {
        val bank = render(KeyboardBuild(foam = 2)).bank
        fun loudness(effort: Int) = (0 until 8).sumOf { power(bank, it * 3 + effort).sum() }
        assertTrue(loudness(2) > loudness(1) * 1.2)
        assertTrue(loudness(1) > loudness(0) * 1.2)
        val acoustics = BuildAcoustics(KeyboardBuild())
        fun sharpness(effort: Double): Double {
            val pulse = DoubleArray(400)
            acoustics.press(effort).force.addTo(pulse, 0, 1.0)
            return pulse.max()
        }
        assertTrue(sharpness(1.26) > sharpness(0.78))
    }

    @Test
    fun keysSoundDifferentInEachEar() {
        val bank = render(KeyboardBuild(foam = 2)).bank
        val left = power(bank, 1, side = 0)
        val right = power(bank, 1, side = 1)
        assertTrue(left.indices.sumOf { abs(left[it] - right[it]) } > 0.01 * left.sum())
    }

    @Test
    fun repeatedKeysNeverUseTheSameSliceTwice() {
        val renderer = SoundRenderer(48_000, Random(3))
        listOf("KeyA", "Space", "Enter").forEach { code ->
            val slices = List(50) { renderer.builtSliceIndex(KeyMap.sound(code), up = false) }
            assertTrue(slices.distinct().size >= 2)
            if (code != "Enter") assertTrue(slices.zipWithNext().all { (a, b) -> a != b })
            assertTrue(slices.all { it in 0 until 39 })
        }
        assertTrue(renderer.builtSliceIndex(KeyMap.sound("KeyP"), up = true) in 24 until 32)
    }

    @Test
    fun savedBuildsKeepBothChannels() {
        val rendered = render(KeyboardBuild())
        val wav = KeyRecording.toWav(rendered.samples, BankLayout.Built.channels)
        val bank = WavReader.readBank(wav, 1f)
        assertEquals(BankLayout.Built, bank.layout)
        assertArrayEquals(rendered.samples, bank.samples)
        val old = WavReader.readBank(KeyRecording.toWav(ShortArray(10)), 1f)
        assertEquals(BankLayout.Recorded, old.layout)
    }
}
