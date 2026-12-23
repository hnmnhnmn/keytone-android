package com.mapdev.keytone.navigation

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue

class TopLevelBackStack<T : Any>(
    private val startKey: T,
) {
    var topLevelKey by mutableStateOf(startKey)
        private set

    val backStack = mutableStateListOf(startKey)

    fun switchTo(key: T) {
        if (key == topLevelKey && backStack.size <= 2) return

        if (key == startKey) {
            if (backStack.size > 1) {
                backStack.removeRange(1, backStack.size)
            }
        } else if (backStack.size < 2) {
            backStack.add(key)
        } else {
            backStack[1] = key
            if (backStack.size > 2) {
                backStack.removeRange(2, backStack.size)
            }
        }
        topLevelKey = key
    }

    fun push(key: T) {
        backStack.add(key)
    }

    fun reselect(key: T) {
        if (key != topLevelKey) {
            switchTo(key)
            return
        }

        if (backStack.size > 2) {
            backStack.removeRange(2, backStack.size)
        }
    }

    fun removeLast() {
        if (backStack.size > 1) {
            backStack.removeAt(backStack.lastIndex)
            topLevelKey = backStack.last()
        }
    }
}
