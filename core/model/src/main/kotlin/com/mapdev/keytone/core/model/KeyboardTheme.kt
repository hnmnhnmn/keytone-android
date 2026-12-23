package com.mapdev.keytone.core.model

import androidx.compose.runtime.Immutable

enum class KeyShape { Square, Soft, Round }

@Immutable
data class KeyboardColors(
    val background: Int,
    val key: Int,
    val text: Int,
    val accent: Int,
) {
    fun encode(): String = listOf(background, key, text, accent).joinToString(",")

    companion object {
        fun decode(value: String): KeyboardColors? {
            val parts = value.split(',').mapNotNull(String::toIntOrNull)
            if (parts.size != 4) return null
            return KeyboardColors(parts[0], parts[1], parts[2], parts[3])
        }
    }
}

enum class KeyboardTheme(
    val id: String,
    val colors: KeyboardColors?,
) {
    App("app", null),
    Cloud("cloud", 0xD1D5DB, 0xFFFFFF, 0x111418, 0x0A7AFF),
    Graphite("graphite", 0x1B1B1D, 0x4A4A4E, 0xFFFFFF, 0x0A84FF),
    Beige("beige", 0xBDB5A4, 0xEDE6D6, 0x3B352B, 0xB4472E),
    Sakura("sakura", 0xF7D4DC, 0xFFF6F7, 0x6B2B3E, 0xC93F68),
    Matcha("matcha", 0xBFD0AE, 0xF4F7EA, 0x2C4025, 0x4C7A3A),
    Lavender("lavender", 0xD5CDF0, 0xF8F5FF, 0x3A2F63, 0x6D4FD0),
    Ocean("ocean", 0x0B2A3C, 0x17465F, 0xE3F5FB, 0xF2B544),
    Neon("neon", 0x160B2E, 0x2D1A57, 0x7DF3FF, 0xFF4FB8),
    Espresso("espresso", 0x2A1D17, 0x4A352B, 0xF5E4D3, 0xE39A5B),
    Custom("custom", null);

    constructor(
        id: String,
        background: Int,
        key: Int,
        text: Int,
        accent: Int,
    ) : this(
        id,
        KeyboardColors(background.opaque(), key.opaque(), text.opaque(), accent.opaque()),
    )

    companion object {
        fun of(id: String?): KeyboardTheme = entries.firstOrNull { it.id == id } ?: App
    }
}

private fun Int.opaque(): Int = this or (0xFF shl 24)

val AppSettings.keyboardColors: KeyboardColors?
    get() = if (keyboardTheme == KeyboardTheme.Custom) customKeyboardColors else keyboardTheme.colors
