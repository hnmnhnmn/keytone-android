plugins {
    id("productbase.android.library")
    id("productbase.android.hilt")
}

android {
    namespace = "com.mapdev.keytone.core.audio"

    testOptions {
        unitTests.isIncludeAndroidResources = true
    }
}

dependencies {
    api(project(":core:model"))
    api(project(":core:data"))

    implementation(libs.androidx.core.ktx)
    implementation(libs.kotlinx.coroutines.android)

    testImplementation(libs.kotlinx.coroutines.test)
    testImplementation(keytone.robolectric)
    testImplementation(libs.androidx.test.ext.junit)
}
