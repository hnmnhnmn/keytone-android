import java.util.Properties
import org.gradle.api.tasks.testing.logging.TestExceptionFormat

plugins {
    id("productbase.android.application")
    id("productbase.android.compose")
    id("productbase.android.hilt")
    alias(libs.plugins.kotlin.serialization)
    alias(keytone.plugins.aboutlibraries)
}

if (file("google-services.json").exists()) {
    apply(plugin = libs.plugins.google.services.get().pluginId)
}

val appResDirectory = layout.projectDirectory.dir("src/main/res")
val appLocaleFilters = BuildLocales.localeFilters(appResDirectory.asFile)
val appSupportedLocales = BuildLocales.supportedLocalesBuildConfigValue(appLocaleFilters)
val keystoreFile: File = rootProject.file("key.properties")
val keystoreProperties = Properties().apply {
    if (keystoreFile.exists()) keystoreFile.inputStream().use(::load)
}
val gitVersionCode = providers.exec {
    commandLine("git", "rev-list", "--count", "HEAD")
    isIgnoreExitValue = true
}.standardOutput.asText.map { it.trim().toIntOrNull() ?: 1 }

tasks.register<BuildLocaleTask>("buildLocales") {
    group = "verification"
    description = "Builds the locale metadata used by app resources and runtime settings."
    resDirectory.set(appResDirectory)
    localeFilters.set(appLocaleFilters)
    supportedLocales.set(appSupportedLocales)
    outputFile.set(layout.buildDirectory.file("generated/locales/locales.properties"))
}

android {
    namespace = "com.mapdev.keytone"

    defaultConfig {
        applicationId = "com.mapdev.keytone"
        versionCode = gitVersionCode.get()
        versionName = "1.0.0"
        buildConfigField("String", "SUPPORTED_LOCALES", appSupportedLocales)
    }

    androidResources {
        generateLocaleConfig = true
        localeFilters += appLocaleFilters
    }

    signingConfigs {
        create("release") {
            storeFile = file(keystoreProperties["RELEASE_STORE_FILE"] ?: "keystore/keytone.jks")
            storePassword = keystoreProperties["RELEASE_STORE_PASSWORD"] as String?
            keyAlias = keystoreProperties["RELEASE_KEY_ALIAS"] as String?
            keyPassword = keystoreProperties["RELEASE_KEY_PASSWORD"] as String?
        }
    }

    buildTypes {
        release {
            signingConfig = if (keystoreFile.exists()) signingConfigs.getByName("release") else null
        }
        create("fast") {
            initWith(getByName("release"))
            signingConfig = signingConfigs.getByName("debug")
            matchingFallbacks += "release"
        }
    }

    buildFeatures {
        buildConfig = true
    }

    testOptions {
        unitTests.isIncludeAndroidResources = true
        unitTests.all {
            it.testLogging { exceptionFormat = TestExceptionFormat.FULL }
        }
    }

    bundle {
        language {
            enableSplit = false
        }
    }
}

dependencies {
    implementation(project(":core:audio"))
    implementation(project(":core:data"))
    implementation(project(":core:datastore"))
    implementation(project(":core:model"))
    implementation(project(":core:ui"))
    implementation(project(":keyboard"))
    implementation(project(":feature:background"))
    implementation(project(":feature:builds"))
    implementation(project(":feature:feed"))
    implementation(project(":feature:home"))
    implementation(project(":feature:keyboards"))
    implementation(project(":feature:preferences"))
    implementation(project(":feature:record"))
    implementation(project(":feature:welcome"))

    implementation(keytone.appcompat)
    implementation(keytone.coil.compose)
    implementation(keytone.compose.icons.extended)
    implementation(keytone.lifecycle.navigation3)
    implementation(keytone.material)
    implementation(keytone.navigation3.runtime)
    implementation(keytone.navigation3.ui)
    implementation(libs.androidx.activity.compose)
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.hilt.navigation.compose)
    implementation(libs.androidx.lifecycle.runtime.compose)
    implementation(libs.androidx.lifecycle.viewmodel.compose)
    implementation(libs.kotlinx.serialization.json)

    testImplementation(platform(libs.compose.bom))
    testImplementation(platform(libs.firebase.bom))
    testImplementation(project(":core:testing"))
    testImplementation(keytone.compose.ui.test)
    testImplementation(keytone.firebase.auth)
    testImplementation(keytone.robolectric)
    testImplementation(libs.androidx.test.ext.junit)
}
