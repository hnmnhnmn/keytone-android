plugins {
    id("productbase.android.library")
    id("productbase.android.compose")
    id("productbase.android.hilt")
}

android {
    namespace = "com.mapdev.keytone.feature.preferences"
}

dependencies {
    implementation(project(":core:audio"))
    implementation(project(":core:data"))
    implementation(project(":core:model"))
    implementation(project(":core:ui"))
    implementation(project(":keyboard"))

    implementation(keytone.compose.icons.extended)
    implementation(libs.androidx.hilt.navigation.compose)
    implementation(libs.androidx.lifecycle.runtime.compose)
    implementation(libs.androidx.lifecycle.viewmodel.compose)
    implementation(keytone.aboutlibraries.core)
    implementation(keytone.aboutlibraries.compose)

    testImplementation(project(":core:testing"))
}
