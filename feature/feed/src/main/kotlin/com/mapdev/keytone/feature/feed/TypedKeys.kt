package com.mapdev.keytone.feature.feed

import com.mapdev.keytone.core.audio.KeyMap
import java.text.Normalizer

object TypedKeys {
    private const val MaxKeys = 24
    private const val Circumflex = '\u0302'

    private val markKeys = mapOf(
        '\u0300' to "KeyF",
        '\u0301' to "KeyS",
        '\u0303' to "KeyX",
        '\u0306' to "KeyW",
        '\u0309' to "KeyR",
        '\u031B' to "KeyW",
        '\u0323' to "KeyJ",
    )

    private val symbolKeys: Map<Char, String> = buildMap {
        put('-', "Minus")
        put('=', "Equal")
        put('[', "BracketLeft")
        put(']', "BracketRight")
        put('\\', "Backslash")
        put(';', "Semicolon")
        put('\'', "Quote")
        put('/', "Slash")
        put('`', "Backquote")
    }

    private val shiftedKeys: Map<Char, String> = buildMap {
        "!@#$%^&*()".forEachIndexed { index, char -> put(char, "Digit${(index + 1) % 10}") }
        "_+{}|:\"?~".zip("-=[]\\;'/`").forEach { (char, key) -> put(char, symbolKeys.getValue(key)) }
        put('<', "Comma")
        put('>', "Period")
    }

    fun between(old: String, new: String): List<String> {
        if (old == new) return emptyList()
        val prefix = old.commonPrefixWith(new).length
        val suffix = old.drop(prefix).commonSuffixWith(new.drop(prefix)).length
        val removed = old.substring(prefix, old.length - suffix)
        val added = new.substring(prefix, new.length - suffix)
        val before = fold(removed)
        val after = fold(added)
        return when {
            added.isEmpty() -> listOf("Backspace")
            before.equals(after, ignoreCase = true) -> listOfNotNull(markKey(removed, added))
            after.startsWith(before, ignoreCase = true) -> keys(after.drop(before.length))
            before.startsWith(after, ignoreCase = true) -> listOf("Backspace")
            else -> keys(after)
        }
    }

    private fun keys(text: String): List<String> = text.flatMap(::keysFor).take(MaxKeys)

    private fun keysFor(char: Char): List<String> {
        shiftedKeys[char]?.let { return listOf("ShiftLeft", it) }
        symbolKeys[char]?.let { return listOf(it) }
        val code = KeyMap.codeForChar(char)
        return when {
            code.startsWith("Char") -> emptyList()
            char.isUpperCase() -> listOf("ShiftLeft", code)
            else -> listOf(code)
        }
    }

    private fun markKey(removed: String, added: String): String? {
        val remaining = marks(removed).toMutableList()
        return marks(added).firstOrNull { !remaining.remove(it) }
            ?: "KeyZ".takeIf { remaining.isNotEmpty() }
    }

    private fun marks(text: String): List<String> = buildList {
        var base = ' '
        Normalizer.normalize(text, Normalizer.Form.NFD).forEach { char ->
            when {
                char == 'đ' || char == 'Đ' -> add("KeyD")
                char == Circumflex -> add(KeyMap.codeForChar(base))
                char in markKeys -> add(markKeys.getValue(char))
                else -> base = char
            }
        }
    }

    private fun fold(text: String): String = Normalizer.normalize(text, Normalizer.Form.NFD)
        .filterNot { it.category == CharCategory.NON_SPACING_MARK }
        .replace('đ', 'd')
        .replace('Đ', 'D')
}
