package com.mapdev.keytone.keyboard

import androidx.compose.runtime.Immutable

enum class KeyboardPage { Letters, Symbols, MoreSymbols }

enum class ShiftState { Off, Once, Locked }

sealed interface KeyAction {
    data class Text(val char: Char) : KeyAction
    data object Shift : KeyAction
    data object Backspace : KeyAction
    data object Enter : KeyAction
    data object Space : KeyAction
    data object Language : KeyAction
    data class Page(val page: KeyboardPage) : KeyAction
}

@Immutable
data class KeyboardKey(
    val action: KeyAction,
    val weight: Float = 1f,
    val hint: Char? = null,
) {
    val isLetter: Boolean get() = action is KeyAction.Text && action.char.isLetter()
}

@Immutable
data class KeyboardRow(
    val keys: List<KeyboardKey>,
    val inset: Float = 0f,
)

@Immutable
data class PlacedKey(
    val key: KeyboardKey,
    val row: Int,
    val left: Float,
    val right: Float,
) {
    val center: Float get() = (left + right) / 2
}

object KeyboardLayouts {
    const val RowWeight = 10f
    private const val Digits = "1234567890"
    private const val WideWeight = 1.5f

    fun rows(page: KeyboardPage, numberRow: Boolean): List<KeyboardRow> = when (page) {
        KeyboardPage.Letters -> buildList {
            if (numberRow) add(characters(Digits))
            add(
                KeyboardRow(
                    "qwertyuiop".mapIndexed { index, char ->
                        KeyboardKey(
                            action = KeyAction.Text(char),
                            hint = if (numberRow) null else Digits[index],
                        )
                    },
                ),
            )
            add(characters("asdfghjkl").copy(inset = 0.5f))
            add(
                KeyboardRow(
                    listOf(KeyboardKey(KeyAction.Shift, WideWeight)) +
                        characters("zxcvbnm").keys +
                        KeyboardKey(KeyAction.Backspace, WideWeight),
                ),
            )
            add(bottomRow(KeyboardPage.Symbols))
        }

        KeyboardPage.Symbols -> symbolRows(
            first = Digits,
            second = "@#\$₫_&-+()",
            third = "*\"':;!?",
            other = KeyboardPage.MoreSymbols,
        )

        KeyboardPage.MoreSymbols -> symbolRows(
            first = "~`|•√π÷×§∆",
            second = "£€¥^°={}\\/",
            third = "%©®[]<>",
            other = KeyboardPage.Symbols,
        )
    }

    fun place(rows: List<KeyboardRow>): List<PlacedKey> = rows.flatMapIndexed { index, row ->
        var x = row.inset
        row.keys.map { key ->
            PlacedKey(key, index, x / RowWeight, (x + key.weight) / RowWeight)
                .also { x += key.weight }
        }
    }

    fun hitTest(keys: List<PlacedKey>, x: Float, y: Float): PlacedKey? {
        val rowCount = keys.maxOfOrNull { it.row + 1 } ?: return null
        val row = (y * rowCount).toInt().coerceIn(0, rowCount - 1)
        return keys.filter { it.row == row }.minByOrNull {
            when {
                x < it.left -> it.left - x
                x > it.right -> x - it.right
                else -> 0f
            }
        }
    }

    private fun symbolRows(
        first: String,
        second: String,
        third: String,
        other: KeyboardPage,
    ): List<KeyboardRow> = listOf(
        characters(first),
        characters(second),
        KeyboardRow(
            listOf(KeyboardKey(KeyAction.Page(other), WideWeight)) +
                characters(third).keys +
                KeyboardKey(KeyAction.Backspace, WideWeight),
        ),
        bottomRow(KeyboardPage.Letters),
    )

    private fun characters(text: String) =
        KeyboardRow(text.map { KeyboardKey(KeyAction.Text(it)) })

    private fun bottomRow(page: KeyboardPage) = KeyboardRow(
        listOf(
            KeyboardKey(KeyAction.Page(page), WideWeight),
            KeyboardKey(KeyAction.Language),
            KeyboardKey(KeyAction.Text(',')),
            KeyboardKey(KeyAction.Space, 4f),
            KeyboardKey(KeyAction.Text('.')),
            KeyboardKey(KeyAction.Enter, WideWeight),
        ),
    )
}
