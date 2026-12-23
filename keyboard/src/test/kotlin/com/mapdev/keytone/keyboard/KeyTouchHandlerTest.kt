package com.mapdev.keytone.keyboard

import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.test.advanceTimeBy
import kotlinx.coroutines.test.runTest
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

@OptIn(ExperimentalCoroutinesApi::class)
class KeyTouchHandlerTest {
    private val keys = KeyboardLayouts.place(KeyboardLayouts.rows(KeyboardPage.Letters, false))
    private val events = mutableListOf<String>()

    private fun key(char: Char) = keys.first { it.key.action == KeyAction.Text(char) }
    private fun name(action: KeyAction) =
        if (action is KeyAction.Text) action.char.toString() else action.toString()

    private fun handler(scope: kotlinx.coroutines.CoroutineScope) = KeyTouchHandler(
        scope = scope,
        onPress = {},
        onRelease = {},
        onAction = { events += name(it) },
        onLongPress = { it.hint?.let { hint -> events += hint.toString() } != null },
    )

    @Test
    fun rolledKeysKeepTheirOrder() = runTest {
        val handler = handler(backgroundScope)
        handler.down(1, key('a'))
        handler.down(2, key('s'))
        handler.up(2)
        handler.up(1)
        assertEquals(listOf("a", "s"), events)
        assertTrue(handler.pressed.isEmpty())
    }

    @Test
    fun longPressTypesTheHintOnce() = runTest {
        val handler = handler(backgroundScope)
        handler.down(1, key('q'))
        advanceTimeBy(1_000)
        handler.up(1)
        assertEquals(listOf("1"), events)
    }

    @Test
    fun backspaceRepeatsUntilReleased() = runTest {
        val handler = handler(backgroundScope)
        handler.down(1, keys.first { it.key.action == KeyAction.Backspace })
        assertEquals(1, events.size)
        advanceTimeBy(1_000)
        val count = events.size
        assertTrue(count in 10..20)
        handler.up(1)
        advanceTimeBy(1_000)
        assertEquals(count, events.size)
    }

    @Test
    fun everyPointHitsAKey() {
        KeyboardPage.entries.forEach { page ->
            val placed = KeyboardLayouts.place(KeyboardLayouts.rows(page, true))
            placed.forEach {
                assertEquals(it, KeyboardLayouts.hitTest(placed, it.center, (it.row + 0.5f) / (placed.last().row + 1)))
            }
        }
        assertEquals(key('a'), KeyboardLayouts.hitTest(keys, 0f, 0.3f))
        assertEquals(key('l'), KeyboardLayouts.hitTest(keys, 1f, 0.3f))
    }
}
