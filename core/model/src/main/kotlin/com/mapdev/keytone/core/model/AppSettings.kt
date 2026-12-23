package com.mapdev.keytone.core.model

import androidx.compose.runtime.Immutable

enum class TypingLanguage { English, Vietnamese }

@Immutable
data class AppSettings(
    val boardId: String = "air75",
    val bankId: String = "red",
    val soundEnabled: Boolean = true,
    val volume: Float = 0.74f,
    val releaseSounds: Boolean = true,
    val muteWhenSilent: Boolean = true,
    val ambienceId: String? = null,
    val ambienceVolume: Float = 0.5f,
    val ambienceOnlyTyping: Boolean = true,
    val typingLanguage: TypingLanguage = TypingLanguage.English,
    val numberRow: Boolean = false,
    val haptics: Boolean = true,
    val keyPopup: Boolean = true,
    val autoCapitalize: Boolean = true,
    val likedBoards: Set<String> = emptySet(),
    val hiddenComments: Set<String> = emptySet(),
    val keyboardGrid: Boolean = false,
    val keyboardTheme: KeyboardTheme = KeyboardTheme.App,
    val customKeyboardColors: KeyboardColors? = null,
    val keyShape: KeyShape = KeyShape.Soft,
)
