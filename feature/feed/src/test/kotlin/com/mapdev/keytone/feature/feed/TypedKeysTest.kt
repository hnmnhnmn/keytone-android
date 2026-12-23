package com.mapdev.keytone.feature.feed

import org.junit.Assert.assertEquals
import org.junit.Test

class TypedKeysTest {
    private fun check(old: String, new: String, vararg keys: String) =
        assertEquals("$old -> $new", keys.toList(), TypedKeys.between(old, new))

    @Test
    fun plainTyping() {
        check("", "a", "KeyA")
        check("", "H", "ShiftLeft", "KeyH")
        check("ok", "ok ", "Space")
        check("ok", "ok\n", "Enter")
        check("ok", "ok!", "ShiftLeft", "Digit1")
        check("ok", "ok?", "ShiftLeft", "Slash")
        check("ok", "ok)", "ShiftLeft", "Digit0")
        check("ac", "abc", "KeyB")
        check("ok", "ok\uD83D\uDE00")
        check("same", "same")
    }

    @Test
    fun deleting() {
        check("ab", "a", "Backspace")
        check("hello world", "hello ", "Backspace")
        check("oàn", "òa", "Backspace")
    }

    @Test
    fun telex() {
        check("a", "á", "KeyS")
        check("ha", "hà", "KeyF")
        check("a", "ả", "KeyR")
        check("a", "ã", "KeyX")
        check("a", "ạ", "KeyJ")
        check("a", "â", "KeyA")
        check("e", "ê", "KeyE")
        check("a", "ă", "KeyW")
        check("uo", "ươ", "KeyW")
        check("d", "đ", "KeyD")
        check("â", "ấ", "KeyS")
        check("hòa", "hoàn", "KeyN")
        check("á", "as", "KeyS")
        check("á", "a", "KeyZ")
    }

    @Test
    fun suggestions() {
        check("ti", "tiếng", "KeyE", "KeyN", "KeyG")
        check("teh", "the", "KeyH", "KeyE")
    }
}
