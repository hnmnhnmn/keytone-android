package com.mapdev.keytone.core.ui.locale

import android.app.LocaleManager
import android.content.Context
import android.os.Build
import android.os.LocaleList
import androidx.appcompat.app.AppCompatDelegate
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.neverEqualPolicy
import androidx.compose.runtime.remember
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.core.os.LocaleListCompat
import com.mapdev.keytone.core.ui.R
import java.util.Locale

@Immutable
data class AppLocaleState(
    val currentLocale: Locale,
    val isFollowingSystem: Boolean,
    val supportedLocales: List<AppLocale>,
) {
    @Immutable
    sealed interface AppLocale {
        data object FollowSystem : AppLocale

        data class Language(val locale: Locale) : AppLocale {
            fun matches(other: Locale): Boolean {
                return if (locale.country.isEmpty()) {
                    locale.language == other.language
                } else {
                    locale.language == other.language && locale.country == other.country
                }
            }
        }
    }

    @Stable
    fun isCurrentLanguage(locale: AppLocale): Boolean = when (locale) {
        AppLocale.FollowSystem -> isFollowingSystem
        is AppLocale.Language -> !isFollowingSystem && locale.matches(currentLocale)
    }
}

@Stable
class AppLocaleManager(supportedLocales: String) {
    private val supportedLanguages = buildList {
        add(AppLocaleState.AppLocale.FollowSystem)
        addAll(
            supportedLocales
                .split(',')
                .asSequence()
                .filter(String::isNotBlank)
                .sorted()
                .distinct()
                .map { languageTag ->
                    AppLocaleState.AppLocale.Language(
                        Locale.forLanguageTag(languageTag).stripExtensions(),
                    )
                }
                .distinctBy { it.locale.toLanguageTag() }
                .toList(),
        )
    }

    private val localesChanged = mutableStateOf(Unit, neverEqualPolicy())

    @Composable
    fun rememberAppLocaleState(): AppLocaleState {
        val context = LocalContext.current
        val configurationLocale = LocalConfiguration.current.locales[0]
        localesChanged.value
        val isFollowingSystem = context.applicationLocaleTags().isEmpty()

        return remember(configurationLocale, isFollowingSystem) {
            AppLocaleState(
                currentLocale = configurationLocale,
                isFollowingSystem = isFollowingSystem,
                supportedLocales = supportedLanguages,
            )
        }
    }

    fun changeLanguage(context: Context, locale: AppLocaleState.AppLocale) {
        val languageTags = when (locale) {
            AppLocaleState.AppLocale.FollowSystem -> ""
            is AppLocaleState.AppLocale.Language -> locale.locale.toLanguageTag()
        }
        context.setApplicationLocaleTags(languageTags)
        localesChanged.value = Unit
    }
}

private fun Context.applicationLocaleTags(): String {
    return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
        getSystemService(LocaleManager::class.java).applicationLocales.toLanguageTags()
    } else {
        AppCompatDelegate.getApplicationLocales().toLanguageTags()
    }
}

private fun Context.setApplicationLocaleTags(languageTags: String) {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
        getSystemService(LocaleManager::class.java).applicationLocales =
            LocaleList.forLanguageTags(languageTags)
    } else {
        AppCompatDelegate.setApplicationLocales(
            LocaleListCompat.forLanguageTags(languageTags),
        )
    }
}

@Composable
fun AppLocaleState.AppLocale.localizedDisplayName(): String = when (this) {
    AppLocaleState.AppLocale.FollowSystem -> stringResource(R.string.follow_system)
    is AppLocaleState.AppLocale.Language -> remember(locale) {
        locale.getDisplayName(locale).replaceFirstChar { first ->
            if (first.isLowerCase()) first.titlecase(locale) else first.toString()
        }
    }
}
