package com.mapdev.keytone.keyboard

import android.os.SystemClock
import android.text.InputType
import android.view.KeyEvent
import android.view.inputmethod.EditorInfo
import android.view.inputmethod.InputConnection
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue

enum class EnterAction { NewLine, Go, Search, Send, Next, Done }

class KeyboardController(
    private val connection: () -> InputConnection?,
    private val clock: () -> Long = SystemClock::uptimeMillis,
) {
    var page by mutableStateOf(KeyboardPage.Letters)
        private set

    var shift by mutableStateOf(ShiftState.Off)
        private set

    var enterAction by mutableStateOf(EnterAction.NewLine)
        private set

    var isVietnamese = false
        set(value) {
            if (field == value) return
            finishComposing()
            field = value
        }

    var autoCapitalize = true
        set(value) {
            if (field == value) return
            field = value
            updateAutoShift()
        }

    private val composer = TelexComposer()
    private var inputType = 0
    private var imeOptions = 0
    private var allowsComposing = true
    private var lastShiftTap = Long.MIN_VALUE

    fun start(info: EditorInfo) {
        composer.clear()
        inputType = info.inputType
        imeOptions = info.imeOptions
        allowsComposing = allowsComposing(info.inputType)
        enterAction = enterAction(info)
        page = when (inputType and InputType.TYPE_MASK_CLASS) {
            InputType.TYPE_CLASS_NUMBER,
            InputType.TYPE_CLASS_PHONE,
            InputType.TYPE_CLASS_DATETIME,
            -> KeyboardPage.Symbols

            else -> KeyboardPage.Letters
        }
        shift = ShiftState.Off
        lastShiftTap = Long.MIN_VALUE
        updateAutoShift()
    }

    fun finish() {
        composer.clear()
    }

    fun onSelectionChanged(start: Int, end: Int, composingEnd: Int) {
        if (!composer.isEmpty && (start != composingEnd || end != composingEnd)) {
            finishComposing()
        }
        if (composer.isEmpty) updateAutoShift()
    }

    fun perform(action: KeyAction) {
        when (action) {
            is KeyAction.Text -> type(action.char)
            KeyAction.Space -> type(' ')
            KeyAction.Shift -> toggleShift()
            KeyAction.Backspace -> backspace()
            KeyAction.Enter -> enter()
            KeyAction.Language -> finishComposing()
            is KeyAction.Page -> page = action.page
        }
    }

    fun finishComposing() {
        if (composer.isEmpty) return
        composer.clear()
        connection()?.finishComposingText()
    }

    private fun type(char: Char) {
        val connection = connection() ?: return
        val typed = if (shift != ShiftState.Off) char.uppercaseChar() else char
        if (isVietnamese && allowsComposing && typed.lowercaseChar() in 'a'..'z') {
            connection.setComposingText(composer.push(typed), 1)
        } else {
            connection.beginBatchEdit()
            finishComposing()
            connection.commitText(typed.toString(), 1)
            connection.endBatchEdit()
        }
        if (typed == ' ' && page != KeyboardPage.Letters && !isNumeric()) {
            page = KeyboardPage.Letters
        }
        if (shift == ShiftState.Once) shift = ShiftState.Off
        if (composer.isEmpty) updateAutoShift()
    }

    private fun backspace() {
        val connection = connection() ?: return
        if (!composer.isEmpty) {
            val text = composer.pop()
            if (text.isEmpty()) {
                connection.commitText("", 1)
            } else {
                connection.setComposingText(text, 1)
            }
        } else if (!connection.getSelectedText(0).isNullOrEmpty()) {
            connection.commitText("", 1)
        } else if (inputType == InputType.TYPE_NULL) {
            sendKey(connection, KeyEvent.KEYCODE_DEL)
        } else {
            val before = connection.getTextBeforeCursor(MaxGraphemeLength, 0)
            if (before.isNullOrEmpty()) {
                sendKey(connection, KeyEvent.KEYCODE_DEL)
            } else {
                connection.deleteSurroundingText(lastGraphemeLength(before), 0)
            }
        }
        updateAutoShift()
    }

    private fun enter() {
        val connection = connection() ?: return
        finishComposing()
        val action = imeOptions and EditorInfo.IME_MASK_ACTION
        when {
            enterAction != EnterAction.NewLine -> connection.performEditorAction(action)
            inputType == InputType.TYPE_NULL -> sendKey(connection, KeyEvent.KEYCODE_ENTER)
            else -> connection.commitText("\n", 1)
        }
        updateAutoShift()
    }

    private fun toggleShift() {
        val now = clock()
        val isDoubleTap = lastShiftTap != Long.MIN_VALUE && now - lastShiftTap < DoubleTapMs
        shift = when {
            shift == ShiftState.Locked -> ShiftState.Off
            isDoubleTap -> ShiftState.Locked
            shift == ShiftState.Once -> ShiftState.Off
            else -> ShiftState.Once
        }
        lastShiftTap = if (isDoubleTap) Long.MIN_VALUE else now
    }

    private fun updateAutoShift() {
        if (shift == ShiftState.Locked) return
        val caps = if (autoCapitalize && inputType != InputType.TYPE_NULL) {
            connection()?.getCursorCapsMode(inputType) ?: 0
        } else {
            0
        }
        shift = if (caps != 0) ShiftState.Once else ShiftState.Off
    }

    private fun isNumeric(): Boolean =
        inputType and InputType.TYPE_MASK_CLASS != InputType.TYPE_CLASS_TEXT

    private fun sendKey(connection: InputConnection, keyCode: Int) {
        connection.sendKeyEvent(KeyEvent(KeyEvent.ACTION_DOWN, keyCode))
        connection.sendKeyEvent(KeyEvent(KeyEvent.ACTION_UP, keyCode))
    }

    companion object {
        private const val DoubleTapMs = 350L
        private const val MaxGraphemeLength = 32

        fun lastGraphemeLength(text: CharSequence): Int {
            val iterator = android.icu.text.BreakIterator.getCharacterInstance()
            iterator.setText(text.toString())
            val end = iterator.last()
            val start = iterator.previous()
            return if (start == android.icu.text.BreakIterator.DONE) end else end - start
        }

        fun allowsComposing(inputType: Int): Boolean {
            if (inputType and InputType.TYPE_MASK_CLASS != InputType.TYPE_CLASS_TEXT) return false
            return when (inputType and InputType.TYPE_MASK_VARIATION) {
                InputType.TYPE_TEXT_VARIATION_PASSWORD,
                InputType.TYPE_TEXT_VARIATION_VISIBLE_PASSWORD,
                InputType.TYPE_TEXT_VARIATION_WEB_PASSWORD,
                InputType.TYPE_TEXT_VARIATION_EMAIL_ADDRESS,
                InputType.TYPE_TEXT_VARIATION_WEB_EMAIL_ADDRESS,
                InputType.TYPE_TEXT_VARIATION_URI,
                -> false

                else -> true
            }
        }

        fun enterAction(info: EditorInfo): EnterAction {
            if (info.imeOptions and EditorInfo.IME_FLAG_NO_ENTER_ACTION != 0) {
                return EnterAction.NewLine
            }
            return when (info.imeOptions and EditorInfo.IME_MASK_ACTION) {
                EditorInfo.IME_ACTION_GO -> EnterAction.Go
                EditorInfo.IME_ACTION_SEARCH -> EnterAction.Search
                EditorInfo.IME_ACTION_SEND -> EnterAction.Send
                EditorInfo.IME_ACTION_NEXT -> EnterAction.Next
                EditorInfo.IME_ACTION_DONE -> EnterAction.Done
                else -> EnterAction.NewLine
            }
        }
    }
}
