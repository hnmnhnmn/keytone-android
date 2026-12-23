package com.mapdev.keytone.keyboard

import java.text.Normalizer

class TelexComposer {
    private val raw = StringBuilder()

    var text: String = ""
        private set

    val isEmpty: Boolean get() = raw.isEmpty()

    fun push(char: Char): String {
        raw.append(char)
        text = compose(raw)
        return text
    }

    fun pop(): String {
        if (raw.isEmpty()) return ""
        val remaining = text.dropLast(1)
        raw.setLength(0)
        raw.append(toKeys(remaining))
        text = remaining
        return text
    }

    fun clear() {
        raw.setLength(0)
        text = ""
    }

    companion object {
        private const val None = '\u0000'
        private const val Hat = '\u0302'
        private const val Breve = '\u0306'
        private const val Horn = '\u031B'
        private const val Stroke = '\u0335'
        private const val Vowels = "aeiouy"

        private val toneKeys = mapOf(
            's' to '\u0301',
            'f' to '\u0300',
            'r' to '\u0309',
            'x' to '\u0303',
            'j' to '\u0323',
        )
        private val stopTones = setOf(None, '\u0301', '\u0323')
        private val onsets = setOf(
            "b", "c", "ch", "d", "đ", "g", "gh", "gi", "h", "k", "kh", "l", "m", "n", "ng", "ngh",
            "nh", "p", "ph", "q", "qu", "r", "s", "t", "th", "tr", "v", "x",
        )
        private val codas = setOf("c", "ch", "m", "n", "ng", "nh", "p", "t")
        private val closedNuclei = setOf(
            "a", "ă", "â", "e", "ê", "i", "o", "ô", "ơ", "u", "ư", "y",
            "oa", "oă", "oe", "oo", "uâ", "uê", "uy", "iê", "yê", "uô", "ươ", "uơ", "uyê",
        )
        private val openNuclei = setOf(
            "ai", "ao", "au", "ay", "âu", "ây", "eo", "êu", "ia", "iu", "iêu", "yêu",
            "oai", "oao", "oay", "oeo", "oi", "ôi", "ơi", "ua", "ưa", "ui", "ưi", "ưu",
            "uai", "uao", "uay", "uây", "ueo", "uêu", "uôi", "ươi", "ươu", "uya", "uyu", "ya",
        ) + closedNuclei

        private data class Letter(val base: Char, val mark: Char, val upper: Boolean) {
            val plain: String get() = Normalizer.normalize(symbol(None), Normalizer.Form.NFC)

            fun symbol(tone: Char): String {
                if (mark == Stroke) return "đ"
                return buildString {
                    append(base)
                    if (mark != None) append(mark)
                    if (tone != None) append(tone)
                }
            }
        }

        private class Syllable(val onsetEnd: Int, val nucleusEnd: Int)

        fun compose(keys: CharSequence): String {
            var letters = emptyList<Letter>()
            var tone = None
            var literal = false
            var hornCompleted = false
            for (key in keys) {
                val lower = key.lowercaseChar()
                val typed = Letter(lower, None, key.isUpperCase())
                if (literal) {
                    letters = letters + typed
                    continue
                }
                val hasVowel = split(letters).let { it.nucleusEnd > it.onsetEnd }
                val toneMark = toneKeys[lower]
                when {
                    toneMark != null && hasVowel -> {
                        if (tone == toneMark) {
                            tone = None
                            letters = letters + typed
                            literal = true
                        } else {
                            tone = toneMark
                        }
                    }

                    lower == 'z' && tone != None -> tone = None
                    lower == 'w' -> {
                        val marked = applyW(letters, tone, key.isUpperCase())
                        if (marked != null) {
                            letters = marked
                        } else if (hornCompleted) {
                            hornCompleted = false
                        } else {
                            letters = clearMarks(letters, Breve, Horn) + typed
                            literal = true
                        }
                    }

                    lower == 'd' && letters.firstOrNull()?.base == 'd' -> {
                        if (letters[0].mark == Stroke) {
                            letters = clearMarks(letters, Stroke) + typed
                            literal = true
                        } else {
                            letters = letters.withMark(0, Stroke)
                        }
                    }

                    lower == 'a' || lower == 'e' || lower == 'o' -> {
                        val index = letters.indexOfLast { it.base == lower }
                        if (index >= 0 && index >= split(letters).onsetEnd) {
                            if (letters[index].mark == Hat) {
                                letters = clearMarks(letters, Hat) + typed
                                literal = true
                            } else {
                                val hatted = letters.withMark(index, Hat)
                                letters = if (isValid(hatted, tone)) hatted else letters + typed
                            }
                        } else {
                            letters = letters + typed
                        }
                    }

                    else -> letters = letters + typed
                }
                if (!literal) {
                    val completed = completeHorns(letters)
                    if (completed != letters) hornCompleted = true
                    letters = completed
                    if (!isValid(letters, tone)) return keys.toString()
                }
            }
            return render(letters, tone)
        }

        private fun applyW(letters: List<Letter>, tone: Char, upper: Boolean): List<Letter>? {
            val syllable = split(letters)
            val vowels = syllable.onsetEnd until syllable.nucleusEnd
            if (vowels.isEmpty()) {
                return (letters + Letter('u', Horn, upper)).takeIf { isValid(it, tone) }
            }
            val candidates = buildList {
                val pair = vowels.firstOrNull {
                    it + 1 in vowels && letters[it].base == 'u' && letters[it + 1].base == 'o'
                }
                if (pair != null) {
                    if (pair + 1 < letters.lastIndex) {
                        add(letters.withMark(pair, Horn).withMark(pair + 1, Horn))
                    } else {
                        add(letters.withMark(pair + 1, Horn))
                    }
                }
                for (index in vowels) {
                    if (letters[index].base == 'u' && letters.getOrNull(index + 1)?.base == 'a') {
                        add(letters.withMark(index, Horn))
                    }
                }
                for (index in vowels.reversed()) {
                    when (letters[index].base) {
                        'a' -> add(letters.withMark(index, Breve))
                        'o', 'u' -> add(letters.withMark(index, Horn))
                    }
                }
            }
            return candidates.firstOrNull { it != letters && isValid(it, tone) }
        }

        private fun completeHorns(letters: List<Letter>): List<Letter> {
            val syllable = split(letters)
            val index = syllable.onsetEnd
            if (syllable.nucleusEnd - index < 2) return letters
            val first = letters[index]
            val second = letters[index + 1]
            if (first.base != 'u' || second.base != 'o') return letters
            return when {
                first.mark == Horn && second.mark == None -> letters.withMark(index + 1, Horn)
                first.mark == None && second.mark == Horn && index + 1 < letters.lastIndex ->
                    letters.withMark(index, Horn)

                else -> letters
            }
        }

        private fun split(letters: List<Letter>): Syllable {
            var onset = 0
            while (onset < letters.size && letters[onset].base !in Vowels) onset++
            if (onset == 1 && onset < letters.size) {
                val next = letters.getOrNull(2)
                if (letters[0].base == 'q' && letters[1].base == 'u') {
                    onset = 2
                } else if (
                    letters[0].base == 'g' && letters[1].base == 'i' &&
                    next != null && next.base in Vowels
                ) {
                    onset = 2
                }
            }
            var nucleus = onset
            while (nucleus < letters.size && letters[nucleus].base in Vowels) nucleus++
            return Syllable(onset, nucleus)
        }

        private fun isValid(letters: List<Letter>, tone: Char): Boolean {
            val syllable = split(letters)
            val onset = letters.subList(0, syllable.onsetEnd).joinToString("") { it.plain }
            if (onset.isNotEmpty() && onset !in onsets) return false
            val nucleus = letters.subList(syllable.onsetEnd, syllable.nucleusEnd)
            if (nucleus.isEmpty()) return true
            val coda = letters.subList(syllable.nucleusEnd, letters.size)
                .joinToString("") { it.plain }
            if (coda.isEmpty()) return openNuclei.any { matches(nucleus, it) }
            if (coda !in codas) return false
            if (coda.last() in "cpt" || coda == "ch") {
                if (tone !in stopTones) return false
            }
            return closedNuclei.any { it.length == nucleus.size && matches(nucleus, it) }
        }

        private fun matches(nucleus: List<Letter>, target: String): Boolean {
            if (nucleus.size > target.length) return false
            return nucleus.withIndex().all { (index, letter) ->
                val wanted = target[index]
                if (letter.mark == None) {
                    baseOf(wanted) == letter.base
                } else {
                    letter.plain == wanted.toString()
                }
            }
        }

        private fun render(letters: List<Letter>, tone: Char): String {
            val toneIndex = if (tone == None) -1 else toneIndex(letters)
            return buildString {
                letters.forEachIndexed { index, letter ->
                    val symbol = Normalizer.normalize(
                        letter.symbol(if (index == toneIndex) tone else None),
                        Normalizer.Form.NFC,
                    )
                    append(if (letter.upper) symbol.uppercase() else symbol)
                }
            }
        }

        private fun toneIndex(letters: List<Letter>): Int {
            val syllable = split(letters)
            val start = syllable.onsetEnd
            val end = syllable.nucleusEnd
            val marked = (start until end).lastOrNull { letters[it].mark != None }
            return when {
                marked != null -> marked
                end < letters.size -> end - 1
                end - start >= 3 -> start + 1
                else -> start
            }
        }

        private fun toKeys(text: String): String {
            val tones = StringBuilder()
            val keys = StringBuilder()
            text.forEach { char ->
                if (char == 'đ' || char == 'Đ') {
                    keys.append(if (char == 'đ') "dd" else "Dd")
                    return@forEach
                }
                val parts = Normalizer.normalize(char.toString(), Normalizer.Form.NFD)
                keys.append(parts[0])
                parts.drop(1).forEach { part ->
                    when (part) {
                        Hat -> keys.append(parts[0].lowercaseChar())
                        Breve, Horn -> keys.append('w')
                        else -> toneKeys.entries.firstOrNull { it.value == part }
                            ?.let { tones.append(it.key) }
                    }
                }
            }
            val result = keys.append(tones).toString()
            return if (compose(result) == text) result else text
        }

        private fun baseOf(char: Char): Char =
            Normalizer.normalize(char.toString(), Normalizer.Form.NFD)[0]

        private fun List<Letter>.withMark(index: Int, mark: Char): List<Letter> =
            mapIndexed { i, letter -> if (i == index) letter.copy(mark = mark) else letter }

        private fun clearMarks(letters: List<Letter>, vararg marks: Char): List<Letter> =
            letters.map { if (it.mark in marks) it.copy(mark = None) else it }
    }
}
