package com.mapdev.keytone.core.model

import androidx.compose.runtime.Immutable
import java.util.UUID
import kotlinx.serialization.Serializable

@Immutable
@Serializable
data class CustomSound(
    val id: String,
    val name: String,
    val picture: String,
    val build: KeyboardBuild? = null,
) {
    companion object {
        private const val Prefix = "custom-"

        fun newId(): String = Prefix + UUID.randomUUID()

        fun isCustom(id: String): Boolean = id.startsWith(Prefix)
    }
}
