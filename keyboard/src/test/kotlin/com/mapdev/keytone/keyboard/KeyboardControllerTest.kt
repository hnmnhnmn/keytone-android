package com.mapdev.keytone.keyboard

import android.app.Activity
import android.text.InputType
import android.view.inputmethod.EditorInfo
import android.view.inputmethod.InputConnection
import android.widget.EditText
import org.junit.Assert.assertEquals
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Robolectric
import org.robolectric.RobolectricTestRunner

@RunWith(RobolectricTestRunner::class)
class KeyboardControllerTest {
    private var now = 0L
    private lateinit var field: EditText
    private lateinit var connection: InputConnection
    private val controller = KeyboardController({ connection }, { now })

    private fun open(type: Int, options: Int = 0) {
        val activity = Robolectric.buildActivity(Activity::class.java).setup().get()
        field = EditText(activity).apply {
            inputType = type
            imeOptions = options
        }
        activity.setContentView(field)
        field.requestFocus()
        val info = EditorInfo()
        connection = field.onCreateInputConnection(info)!!
        controller.start(info)
    }

    private fun type(text: String) = text.forEach {
        now += 1_000
        controller.perform(if (it == ' ') KeyAction.Space else KeyAction.Text(it))
    }

    private val content get() = field.text.toString()

    @Test
    fun typesVietnamese() {
        open(InputType.TYPE_CLASS_TEXT)
        controller.isVietnamese = true
        type("tieengs vieetj.")
        assertEquals("tiếng việt.", content)
    }

    @Test
    fun passwordsAreNotComposed() {
        open(InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_VARIATION_PASSWORD)
        controller.isVietnamese = true
        type("aas")
        assertEquals("aas", content)
    }

    @Test
    fun capitalizesSentences() {
        open(InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_CAP_SENTENCES)
        type("hi. you")
        assertEquals("Hi. You", content)
    }

    @Test
    fun shiftLocksOnDoubleTap() {
        open(InputType.TYPE_CLASS_TEXT)
        controller.perform(KeyAction.Shift)
        type("ab")
        assertEquals("Ab", content)
        now += 1_000
        controller.perform(KeyAction.Shift)
        now += 100
        controller.perform(KeyAction.Shift)
        type("cd")
        assertEquals("AbCD", content)
        now += 1_000
        controller.perform(KeyAction.Shift)
        type("e")
        assertEquals("AbCDe", content)
    }

    @Test
    fun backspaceEditsCompositionThenText() {
        open(InputType.TYPE_CLASS_TEXT)
        controller.isVietnamese = true
        type("ab tieengs")
        repeat(20) { controller.perform(KeyAction.Backspace) }
        assertEquals("", content)
    }

    @Test
    fun backspaceDeletesWholeEmojiAndSelection() {
        open(InputType.TYPE_CLASS_TEXT)
        field.setText("a👨‍👩‍👧")
        field.setSelection(field.length())
        controller.perform(KeyAction.Backspace)
        assertEquals("a", content)
        field.setText("hello")
        field.setSelection(1, 5)
        controller.perform(KeyAction.Backspace)
        assertEquals("h", content)
    }

    @Test
    fun movingCursorEndsComposition() {
        open(InputType.TYPE_CLASS_TEXT)
        controller.isVietnamese = true
        type("aa")
        field.setSelection(0)
        controller.onSelectionChanged(0, 0, 1)
        type("s")
        assertEquals("sâ", content)
    }

    @Test
    fun enterFollowsTheField() {
        open(InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_MULTI_LINE)
        controller.perform(KeyAction.Enter)
        assertEquals("\n", content)
        open(InputType.TYPE_CLASS_TEXT, EditorInfo.IME_ACTION_SEARCH)
        assertEquals(EnterAction.Search, controller.enterAction)
        controller.perform(KeyAction.Enter)
        assertEquals("", content)
    }

    @Test
    fun numberFieldsOpenSymbols() {
        open(InputType.TYPE_CLASS_NUMBER)
        assertEquals(KeyboardPage.Symbols, controller.page)
        type("42")
        assertEquals("42", content)
    }
}
