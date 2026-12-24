package com.mapdev.keytone.core.audio

import com.mapdev.keytone.core.model.BuildRecipes
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.NamedBuild
import com.mapdev.keytone.core.model.SoundCatalog
import java.io.File
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class KeyboardBuildTest {
    private val named = NamedBuild(
        name = "Bàn phím & trà 100%",
        build = KeyboardBuild(switchId = "kbs-topre", foam = 10, low = -6, high = 6, blankCaps = true),
    )

    @Test
    fun linksKeepTheNameAndEveryPart() {
        BuildRecipes.all.map { it.named }.plus(named).forEach {
            assertEquals(it, NamedBuild.parse("Try this:\n${it.toLink()}\nbye"))
        }
        assertEquals(named.build, NamedBuild.parse(" ${named.build.toCode()} ")?.build)
    }

    @Test
    fun oldCodesKeepTheirMeaning() {
        assertEquals("AgAyBQAIAQQFAAYCBQ8AEAAFAAAAAQ8FAAAGBgYGBgAAAADW", KeyboardBuild().toCode())
    }

    @Test
    fun damagedCodesAreRefused() {
        val code = named.build.toCode()
        code.indices.forEach { index ->
            val other = if (code[index] == 'A') 'B' else 'A'
            assertNull(KeyboardBuild.fromCode(code.replaceRange(index, index + 1, "$other")))
        }
        listOf("", "hello", "keytone://build/", "keytone://build/${"A".repeat(KeyboardBuild.CodeLength)}").forEach {
            assertNull(NamedBuild.parse(it))
        }
    }

    @Test
    fun everySwitchHasARecording() {
        val catalog = SoundCatalog.parse(File("../data/src/main/assets/catalog.json").readText())
        assertTrue(KeyboardBuild.SwitchIds.all(catalog.banks::containsKey))
    }
}
