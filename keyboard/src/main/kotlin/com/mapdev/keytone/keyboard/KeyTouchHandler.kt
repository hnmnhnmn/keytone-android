package com.mapdev.keytone.keyboard

import androidx.compose.runtime.mutableStateMapOf
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

class KeyTouchHandler(
    private val scope: CoroutineScope,
    private val onPress: (PlacedKey) -> Unit,
    private val onRelease: (PlacedKey) -> Unit,
    private val onAction: (KeyAction) -> Unit,
    private val onLongPress: (KeyboardKey) -> Boolean,
) {
    private class Touch(val key: PlacedKey) {
        var committed = false
        var timer: Job? = null
    }

    private val touches = LinkedHashMap<Long, Touch>()
    val pressed = mutableStateMapOf<Long, PlacedKey>()

    fun down(pointer: Long, key: PlacedKey) {
        commitPending()
        val touch = Touch(key)
        touches[pointer] = touch
        pressed[pointer] = key
        onPress(key)
        when (key.key.action) {
            KeyAction.Shift -> commit(touch)
            KeyAction.Backspace -> {
                commit(touch)
                touch.timer = scope.launch {
                    delay(RepeatDelayMs)
                    while (true) {
                        onAction(KeyAction.Backspace)
                        delay(RepeatIntervalMs)
                    }
                }
            }

            else -> touch.timer = scope.launch {
                delay(LongPressMs)
                if (!touch.committed && onLongPress(key.key)) touch.committed = true
            }
        }
    }

    fun up(pointer: Long) {
        val touch = touches.remove(pointer) ?: return
        touch.timer?.cancel()
        pressed.remove(pointer)
        commit(touch)
        onRelease(touch.key)
    }

    fun cancel() {
        touches.values.forEach { touch ->
            touch.timer?.cancel()
            onRelease(touch.key)
        }
        touches.clear()
        pressed.clear()
    }

    private fun commitPending() {
        touches.values.forEach { touch ->
            touch.timer?.cancel()
            commit(touch)
        }
    }

    private fun commit(touch: Touch) {
        if (touch.committed) return
        touch.committed = true
        onAction(touch.key.key.action)
    }

    private companion object {
        const val LongPressMs = 350L
        const val RepeatDelayMs = 400L
        const val RepeatIntervalMs = 45L
    }
}
