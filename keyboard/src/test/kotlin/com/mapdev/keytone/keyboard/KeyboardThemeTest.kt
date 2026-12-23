package com.mapdev.keytone.keyboard

import androidx.compose.ui.graphics.Color
import com.mapdev.keytone.core.model.KeyboardColors
import com.mapdev.keytone.core.model.KeyboardTheme
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class KeyboardThemeTest {
    @Test
    fun colorsSurviveStorage() {
        val colors = KeyboardTheme.Neon.colors!!
        assertEquals(colors, KeyboardColors.decode(colors.encode()))
        assertNull(KeyboardColors.decode(""))
        assertNull(KeyboardColors.decode("1,2,x,4"))
    }

    @Test
    fun presetLettersAreReadable() {
        KeyboardTheme.entries.forEach { theme ->
            val colors = theme.colors ?: return@forEach
            assertTrue(theme.id, contrast(Color(colors.text), Color(colors.key)) >= 4.5f)
        }
    }
}
