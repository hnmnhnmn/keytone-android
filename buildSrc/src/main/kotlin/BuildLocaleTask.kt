import java.io.File
import java.util.Properties
import org.gradle.api.DefaultTask
import org.gradle.api.file.DirectoryProperty
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.provider.ListProperty
import org.gradle.api.provider.Property
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.InputDirectory
import org.gradle.api.tasks.Optional
import org.gradle.api.tasks.OutputFile
import org.gradle.api.tasks.TaskAction

object BuildLocales {
    fun localeFilters(resDirectory: File): List<String> {
        val defaultLocale = defaultLocale(resDirectory)
        return buildList {
            add(defaultLocale)
            resDirectory
                .listFiles { file -> file.isDirectory && file.name.startsWith("values-") }
                .orEmpty()
                .mapNotNull { it.name.removePrefix("values-").toLocaleFilterOrNull() }
                .sorted()
                .forEach(::add)
        }.distinct()
    }

    fun supportedLocalesBuildConfigValue(localeFilters: List<String>): String {
        return localeFilters.joinToString(
            separator = ",",
            prefix = "\"",
            postfix = "\"",
        ) { it.replace("-r", "-") }
    }

    private fun defaultLocale(resDirectory: File): String {
        val properties = Properties()
        val resourcesProperties = resDirectory.resolve("resources.properties")
        if (resourcesProperties.exists()) {
            resourcesProperties.inputStream().use(properties::load)
        }
        return properties
            .getProperty("unqualifiedResLocale", "en")
            .substringBefore('-')
    }

    private fun String.toLocaleFilterOrNull(): String? {
        if (startsWith("b+")) return removePrefix("b+").replace("+", "-")

        val parts = split('-')
        val language = parts.firstOrNull()
            ?.takeIf { it.matches(Regex("[a-z]{2,3}")) }
            ?: return null
        val region = parts.drop(1)
            .firstOrNull { it.matches(Regex("r([A-Z]{2}|[0-9]{3})")) }
        return if (region == null) language else "$language-$region"
    }
}

abstract class BuildLocaleTask : DefaultTask() {
    @get:InputDirectory
    abstract val resDirectory: DirectoryProperty

    @get:Input
    @get:Optional
    abstract val localeFilters: ListProperty<String>

    @get:Input
    abstract val supportedLocales: Property<String>

    @get:OutputFile
    abstract val outputFile: RegularFileProperty

    @TaskAction
    fun buildLocales() {
        val filters = localeFilters.getOrElse(
            BuildLocales.localeFilters(resDirectory.get().asFile),
        )
        val supported = supportedLocales.getOrElse(
            BuildLocales.supportedLocalesBuildConfigValue(filters),
        )
        outputFile.get().asFile.apply {
            parentFile.mkdirs()
            writeText(
                buildString {
                    appendLine("localeFilters=${filters.joinToString(",")}")
                    appendLine("supportedLocales=$supported")
                },
            )
        }
    }
}
