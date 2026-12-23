plugins {
    id("productbase.android.library")
    id("productbase.android.compose")
}

android {
    namespace = "com.mapdev.keytone.core.ui"
}

dependencies {
    api(project(":core:model"))
    api(project(":core:designsystem"))

    api(keytone.compose.material3)
    implementation(keytone.compose.icons.extended)
    implementation(keytone.appcompat)
    implementation(keytone.coil.compose)
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.lifecycle.runtime.compose)
}
