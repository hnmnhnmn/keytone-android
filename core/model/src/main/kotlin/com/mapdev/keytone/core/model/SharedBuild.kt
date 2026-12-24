package com.mapdev.keytone.core.model

import androidx.compose.runtime.Immutable
import java.net.URLDecoder
import java.net.URLEncoder

@Immutable
data class NamedBuild(val name: String, val build: KeyboardBuild) {
    fun toLink(): String =
        "$LinkStart${build.toCode()}?name=${URLEncoder.encode(name, "UTF-8")}"

    companion object {
        const val MaxNameLength = 40
        private const val LinkStart = "keytone://build/"
        private val link = Regex("""keytone://build/([\w-]+)(?:\?name=([^\s&]+))?""")

        fun parse(text: String): NamedBuild? {
            val match = link.find(text)
            val code = match?.groupValues?.get(1) ?: text.trim()
            val build = KeyboardBuild.fromCode(code) ?: return null
            val name = match?.groupValues?.get(2).orEmpty()
            return NamedBuild(cleanName(name), build)
        }

        private fun cleanName(encoded: String): String =
            runCatching { URLDecoder.decode(encoded, "UTF-8") }.getOrDefault("")
                .replace(Regex("""\p{Cntrl}"""), " ")
                .trim()
                .take(MaxNameLength)
    }
}

@Immutable
data class SharedBuild(
    val id: String,
    val named: NamedBuild,
    val createdAt: Long,
    val isMine: Boolean,
) {
    val hiddenKey: String get() = "builds/$id"
}
