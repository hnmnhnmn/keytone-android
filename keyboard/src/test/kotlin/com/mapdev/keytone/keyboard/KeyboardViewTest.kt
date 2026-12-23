package com.mapdev.keytone.keyboard

import androidx.activity.ComponentActivity
import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.Composable
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import com.mapdev.keytone.core.model.KeyShape
import com.mapdev.keytone.core.model.TypingLanguage
import com.mapdev.keytone.core.ui.theme.KeytoneTheme
import dev.sautao.productbase.core.common.ThemeMode
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
class KeyboardViewTest {
    @get:Rule
    val rule = createAndroidComposeRule<ComponentActivity>()

    private fun capture(name: String) {
        rule.setContent {
            KeytoneTheme(ThemeMode.SYSTEM) {
                Column {
                    Keyboard(KeyboardPage.Letters, ShiftState.Once)
                    Keyboard(KeyboardPage.Letters, ShiftState.Locked, numberRow = true)
                    Keyboard(KeyboardPage.Symbols, ShiftState.Off)
                }
            }
        }
        rule.runOnIdle { rule.activity.saveScreenshot(name) }
    }

    @Composable
    private fun Keyboard(page: KeyboardPage, shift: ShiftState, numberRow: Boolean = false) {
        KeyboardView(
            page = page,
            shift = shift,
            enterAction = EnterAction.Search,
            language = TypingLanguage.Vietnamese,
            numberRow = numberRow,
            showPopup = true,
            style = rememberKeyboardStyle(colors = null, keyShape = KeyShape.Soft),
            onPress = {},
            onRelease = {},
            onAction = {},
            onLongPress = { false },
        )
    }

    @Test
    @Config(qualifiers = "w411dp-h891dp-420dpi")
    fun light() = capture("7-keyboard-light")

    @Test
    @Config(qualifiers = "w411dp-h891dp-night-420dpi")
    fun dark() = capture("8-keyboard-dark")
}
