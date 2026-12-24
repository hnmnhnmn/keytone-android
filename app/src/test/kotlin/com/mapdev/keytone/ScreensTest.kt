package com.mapdev.keytone

import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.hasClickAction
import androidx.compose.ui.test.hasContentDescription
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.isSelectable
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onFirst
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performScrollTo
import androidx.compose.ui.test.performSemanticsAction
import androidx.test.core.app.ApplicationProvider
import com.google.firebase.FirebaseApp
import org.junit.Rule
import org.junit.Test
import org.junit.rules.ExternalResource
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(qualifiers = "w411dp-h891dp-420dpi", shadows = [MasterBankReader::class])
class ScreensTest {
    @get:Rule(order = 0)
    val offline = object : ExternalResource() {
        override fun before() {
            FirebaseApp.getApps(ApplicationProvider.getApplicationContext()).forEach { it.delete() }
        }
    }

    @get:Rule(order = 1)
    val rule = createAndroidComposeRule<MainActivity>()

    private fun capture(name: String) {
        rule.runOnIdle { rule.activity.saveScreenshot(name) }
    }

    private fun openTab(name: String) {
        rule.onAllNodes(hasContentDescription(name) and hasClickAction()).onFirst().performClick()
    }

    private fun openSection(name: String) {
        rule.onNode(hasText(name) and isSelectable()).performSemanticsAction(SemanticsActions.OnClick)
    }

    private fun waitFor(text: String) = rule.waitUntil(10_000) {
        rule.onAllNodes(hasText(text)).fetchSemanticsNodes().isNotEmpty()
    }

    @Test
    fun walksThroughTheApp() {
        waitFor("Make typing sound good")
        capture("1-onboarding-sound")
        rule.onNodeWithText("Next").performClick()
        waitFor("Make it yours")
        capture("1-onboarding-features")
        rule.onNodeWithText("Next").performClick()
        waitFor("Not now")
        capture("1-onboarding-setup")
        rule.onNodeWithText("Not now").performClick()
        waitFor("Typing sounds")
        capture("2-home")
        openTab("Keyboards")
        capture("3-feed")
        rule.onNodeWithContentDescription("Show as grid").performClick()
        waitFor("Record your own keyboard")
        capture("3-keyboards")
        rule.onNodeWithText("Record your own keyboard").performClick()
        waitFor("Start recording")
        capture("7-record")
        rule.onNodeWithContentDescription("Back").performClick()
        openTab("Background")
        capture("4-background")
        openTab("Community")
        waitFor("Norbauer Seneca")
        capture("9-community")
        rule.onNodeWithText("Norbauer Seneca").performClick()
        waitFor("Take apart")
        rule.waitUntil(20_000) {
            rule.onAllNodes(hasContentDescription("Centered at", substring = true))
                .fetchSemanticsNodes().isNotEmpty()
        }
        capture("9-build")
        rule.onNodeWithText("Take apart").performClick()
        waitFor("Assemble")
        capture("9-build-apart")
        val reading = hasContentDescription("Centered at", substring = true)
        fun character() = rule.onAllNodes(reading).fetchSemanticsNodes().firstOrNull()
            ?.config?.get(SemanticsProperties.ContentDescription)
        val before = character()
        rule.onNodeWithText("Assemble").performClick()
        listOf("Keycaps", "Plate & PCB", "Foam", "Sound").forEach { section ->
            openSection(section)
            capture("9-build-${section.lowercase().filter(Char::isLetter)}")
        }
        openSection("Case")
        rule.onNodeWithText("Wood").performScrollTo().performClick()
        rule.waitUntil(20_000) { character().let { it != null && it != before } }
        capture("9-build-parts")
        rule.onNodeWithText("Save and use").performScrollTo()
        capture("9-build-save")
        rule.onNodeWithText("Save and use").performClick()
        waitFor("My builds")
        capture("9-community-saved")
        openTab("Settings")
        capture("5-settings")
        rule.onNodeWithText("Appearance").performScrollTo().performClick()
        capture("6-appearance")
        rule.onNodeWithContentDescription("Back").performClick()
        rule.onNodeWithText("Keyboard theme").performScrollTo().performClick()
        capture("8-theme")
        rule.onNodeWithContentDescription("Sakura").performClick()
        capture("8-theme-sakura")
        rule.onNodeWithContentDescription("Your colors").performScrollTo().performClick()
        waitFor("Hue")
        rule.onNodeWithText("Hue").performScrollTo()
        capture("8-theme-custom")
    }
}
