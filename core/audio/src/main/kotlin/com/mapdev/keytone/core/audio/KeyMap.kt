package com.mapdev.keytone.core.audio

import android.view.KeyEvent

data class KeySound(
    val hash: Long,
    val pan: Float,
    val wide: Boolean,
    val space: Boolean,
) {
    fun column(columns: Int): Int = KeyMap.column(this, columns)
}

object KeyMap {
    private const val PanSpread = 0.8f
    private const val BoardWidth = 16f
    private const val WideKeyWidth = 1.7f

    private val rows: List<List<Pair<String, Float>>> = listOf(
        listOf("Backquote" to 1f) + digits() +
            listOf("Minus" to 1f, "Equal" to 1f, "Backspace" to 2f),
        listOf("Tab" to 1.5f) + letters("QWERTYUIOP") +
            listOf("BracketLeft" to 1f, "BracketRight" to 1f, "Backslash" to 1.5f),
        listOf("CapsLock" to 1.75f) + letters("ASDFGHJKL") +
            listOf("Semicolon" to 1f, "Quote" to 1f, "Enter" to 2.25f),
        listOf("ShiftLeft" to 2.25f) + letters("ZXCVBNM") +
            listOf("Comma" to 1f, "Period" to 1f, "Slash" to 1f, "ShiftRight" to 1.75f),
        listOf(
            "ControlLeft" to 1.25f,
            "AltLeft" to 1.25f,
            "MetaLeft" to 1.25f,
            "Space" to 6.25f,
            "MetaRight" to 1f,
            "AltRight" to 1f,
            "ControlRight" to 1f,
        ),
    )

    private val sounds: Map<String, KeySound> = buildMap {
        rows.forEach { row ->
            var x = 0f
            row.forEach { (code, width) ->
                put(code, sound(code, (x + width / 2) / BoardWidth, width >= WideKeyWidth))
                x += width
            }
        }
    }

    fun sound(code: String, center: Float, wide: Boolean): KeySound = KeySound(
        hash = hash(code),
        pan = ((center - 0.5f) * PanSpread).coerceIn(-1f, 1f),
        wide = wide,
        space = code == "Space",
    )

    fun sound(code: String): KeySound = sounds[code] ?: sound(code, 0.5f, false)

    fun column(key: KeySound, columns: Int): Int =
        ((key.pan / PanSpread + 0.5f) * columns).toInt().coerceIn(0, columns - 1)

    fun hash(code: String): Long =
        code.fold(0L) { value, char -> (value * 31 + char.code) and 0xFFFFFFFFL }

    fun codeForChar(char: Char): String = when (char.lowercaseChar()) {
        ' ' -> "Space"
        '\n' -> "Enter"
        in 'a'..'z' -> "Key${char.uppercaseChar()}"
        in '0'..'9' -> "Digit$char"
        ',' -> "Comma"
        '.' -> "Period"
        else -> "Char${char.code}"
    }

    fun codeForKeyCode(keyCode: Int): String? = when (keyCode) {
        in KeyEvent.KEYCODE_A..KeyEvent.KEYCODE_Z -> "Key${'A' + (keyCode - KeyEvent.KEYCODE_A)}"
        in KeyEvent.KEYCODE_0..KeyEvent.KEYCODE_9 -> "Digit${keyCode - KeyEvent.KEYCODE_0}"
        else -> hardwareCodes[keyCode]
    }

    private val hardwareCodes = mapOf(
        KeyEvent.KEYCODE_SPACE to "Space",
        KeyEvent.KEYCODE_ENTER to "Enter",
        KeyEvent.KEYCODE_NUMPAD_ENTER to "Enter",
        KeyEvent.KEYCODE_DEL to "Backspace",
        KeyEvent.KEYCODE_FORWARD_DEL to "Delete",
        KeyEvent.KEYCODE_TAB to "Tab",
        KeyEvent.KEYCODE_ESCAPE to "Escape",
        KeyEvent.KEYCODE_CAPS_LOCK to "CapsLock",
        KeyEvent.KEYCODE_SHIFT_LEFT to "ShiftLeft",
        KeyEvent.KEYCODE_SHIFT_RIGHT to "ShiftRight",
        KeyEvent.KEYCODE_CTRL_LEFT to "ControlLeft",
        KeyEvent.KEYCODE_CTRL_RIGHT to "ControlRight",
        KeyEvent.KEYCODE_ALT_LEFT to "AltLeft",
        KeyEvent.KEYCODE_ALT_RIGHT to "AltRight",
        KeyEvent.KEYCODE_META_LEFT to "MetaLeft",
        KeyEvent.KEYCODE_META_RIGHT to "MetaRight",
        KeyEvent.KEYCODE_GRAVE to "Backquote",
        KeyEvent.KEYCODE_MINUS to "Minus",
        KeyEvent.KEYCODE_EQUALS to "Equal",
        KeyEvent.KEYCODE_LEFT_BRACKET to "BracketLeft",
        KeyEvent.KEYCODE_RIGHT_BRACKET to "BracketRight",
        KeyEvent.KEYCODE_BACKSLASH to "Backslash",
        KeyEvent.KEYCODE_SEMICOLON to "Semicolon",
        KeyEvent.KEYCODE_APOSTROPHE to "Quote",
        KeyEvent.KEYCODE_COMMA to "Comma",
        KeyEvent.KEYCODE_PERIOD to "Period",
        KeyEvent.KEYCODE_SLASH to "Slash",
        KeyEvent.KEYCODE_DPAD_UP to "ArrowUp",
        KeyEvent.KEYCODE_DPAD_DOWN to "ArrowDown",
        KeyEvent.KEYCODE_DPAD_LEFT to "ArrowLeft",
        KeyEvent.KEYCODE_DPAD_RIGHT to "ArrowRight",
    )

    private fun digits() = "1234567890".map { "Digit$it" to 1f }

    private fun letters(keys: String) = keys.map { "Key$it" to 1f }
}
