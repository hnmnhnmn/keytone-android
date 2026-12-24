plugins {
    id("productbase.android.library")
    id("productbase.android.compose")
    id("productbase.android.hilt")
}

android {
    namespace = "com.mapdev.keytone.core.build3d"
}

dependencies {
    api(project(":core:audio"))
    api(project(":core:model"))
    implementation(project(":core:ui"))

    implementation(keytone.compose.icons.extended)
    implementation(libs.androidx.core.ktx)
}
