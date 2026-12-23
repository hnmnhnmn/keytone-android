package com.mapdev.keytone.keyboard

import org.junit.Assert.assertEquals
import org.junit.Test

class TelexComposerTest {
    @Test
    fun composesVietnameseWords() {
        val words = mapOf(
            "tieengs" to "tiếng",
            "vieetj" to "việt",
            "Vieetj" to "Việt",
            "dduwowngf" to "đường",
            "nguwowif" to "người",
            "hoaf" to "hòa",
            "quas" to "quá",
            "gif" to "gì",
            "nghieng" to "nghieng",
            "nghieengr" to "nghiểng",
            "khoer" to "khỏe",
            "thuyr" to "thủy",
            "toans" to "toán",
            "truwowngf" to "trường",
            "muaf" to "mùa",
            "chuyeenj" to "chuyện",
            "ddepj" to "đẹp",
            "aan" to "ân",
            "awn" to "ăn",
            "ow" to "ơ",
            "uw" to "ư",
            "DDAF" to "ĐÀ",
            "nhuwngx" to "những",
            "khoong" to "không",
            "dungsd" to "đúng",
            "tieengsz" to "tiêng",
            "huyeenf" to "huyền",
            "giuwax" to "giữa",
            "quyeets" to "quyết",
        )
        words.forEach { (raw, expected) ->
            assertEquals(raw, expected, TelexComposer.compose(raw))
        }
    }

    @Test
    fun keepsOtherWordsAsTyped() {
        listOf("hello", "world", "string", "class").forEach {
            assertEquals(it, TelexComposer.compose(it))
        }
    }
}
