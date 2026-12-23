package com.mapdev.keytone.core.ui.theme

import androidx.compose.material3.Typography
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.text.ExperimentalTextApi
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontVariation
import androidx.compose.ui.text.font.FontWeight
import com.mapdev.keytone.core.ui.R

private val DefaultTypography = Typography()

@OptIn(ExperimentalTextApi::class)
@Composable
fun keytoneTypography(): Typography {
    val googleSansFlex400 = FontFamily(
        Font(
            resId = R.font.google_sans_flex_400,
            weight = FontWeight.Normal,
            variationSettings = FontVariation.Settings(
                FontVariation.weight(400),
                FontVariation.Setting("ROND", 100f),
            ),
        ),
    )
    val googleSansFlex600 = FontFamily(
        Font(
            resId = R.font.google_sans_flex_600,
            weight = FontWeight.SemiBold,
            variationSettings = FontVariation.Settings(
                FontVariation.weight(600),
                FontVariation.Setting("ROND", 100f),
            ),
        ),
    )

    return remember {
        Typography(
            displayLarge = DefaultTypography.displayLarge.googleSans(googleSansFlex600),
            displayMedium = DefaultTypography.displayMedium.googleSans(googleSansFlex600),
            displaySmall = DefaultTypography.displaySmall.googleSans(googleSansFlex600),
            headlineLarge = DefaultTypography.headlineLarge.googleSans(googleSansFlex600),
            headlineMedium = DefaultTypography.headlineMedium.googleSans(googleSansFlex600),
            headlineSmall = DefaultTypography.headlineSmall.googleSans(googleSansFlex600),
            titleLarge = DefaultTypography.titleLarge.googleSans(googleSansFlex400),
            titleMedium = DefaultTypography.titleMedium.googleSans(googleSansFlex600),
            titleSmall = DefaultTypography.titleSmall.googleSans(googleSansFlex600),
            bodyLarge = DefaultTypography.bodyLarge.googleSans(googleSansFlex600),
            bodyMedium = DefaultTypography.bodyMedium.googleSans(googleSansFlex400),
            bodySmall = DefaultTypography.bodySmall.googleSans(googleSansFlex400),
            labelLarge = DefaultTypography.labelLarge.googleSans(googleSansFlex600),
            labelMedium = DefaultTypography.labelMedium.googleSans(googleSansFlex600),
            labelSmall = DefaultTypography.labelSmall.googleSans(googleSansFlex600),
        )
    }
}

private fun TextStyle.googleSans(
    fontFamily: FontFamily,
) = copy(
    fontFamily = fontFamily,
    fontFeatureSettings = "ss02, dlig",
)

val unbounded = FontFamily(Font(R.font.unbounded_semibold))
