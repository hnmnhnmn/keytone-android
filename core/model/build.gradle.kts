plugins {
    id("productbase.android.library")
    alias(libs.plugins.kotlin.serialization)
}

android {
    namespace = "com.mapdev.keytone.core.model"
}

dependencies {
    api(platform(libs.compose.bom))
    api(keytone.compose.runtime.annotation)
    implementation(libs.kotlinx.serialization.json)
}
