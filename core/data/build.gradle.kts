plugins {
    id("productbase.android.library")
    id("productbase.android.hilt")
}

android {
    namespace = "com.mapdev.keytone.core.data"

    testOptions {
        unitTests.isIncludeAndroidResources = true
    }
}

dependencies {
    api(project(":core:model"))
    api(project(":core:common"))
    implementation(project(":core:datastore"))

    implementation(platform(libs.firebase.bom))
    implementation(keytone.firebase.auth)
    implementation(keytone.firebase.firestore)
    implementation(keytone.coroutines.play.services)
    implementation(libs.androidx.datastore.preferences)
    implementation(libs.kotlinx.coroutines.android)
    implementation(libs.kotlinx.serialization.json)

    testImplementation(project(":core:testing"))
    testImplementation(keytone.robolectric)
    testImplementation(libs.androidx.test.ext.junit)
}
