pluginManagement {
    includeBuild("../android-product-base/build-logic")
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
    versionCatalogs {
        create("keytone") {
            from(files("gradle/keytone.versions.toml"))
        }
    }
}

rootProject.name = "Keytone"

val productBaseDir = file("../android-product-base")

fun includeAt(path: String, dir: File) {
    include(path)
    project(path).projectDir = dir
}

fun includeBase(path: String) =
    includeAt(path, File(productBaseDir, path.removePrefix(":").replace(':', '/')))

fun includeProduct(path: String) =
    includeAt(path, file(path.removePrefix(":").replace(':', '/')))

includeBase(":core")
includeBase(":core:common")
includeBase(":core:designsystem")
includeBase(":core:datastore")
includeBase(":core:testing")
includeBase(":feature")
includeBase(":feature:onboarding")

includeProduct(":core:model")
includeProduct(":core:data")
includeProduct(":core:audio")
includeProduct(":core:ui")
includeProduct(":core:build3d")
includeProduct(":keyboard")
includeProduct(":feature:home")
includeProduct(":feature:keyboards")
includeProduct(":feature:feed")
includeProduct(":feature:record")
includeProduct(":feature:builds")
includeProduct(":feature:background")
includeProduct(":feature:preferences")
includeProduct(":feature:welcome")
includeProduct(":app")
