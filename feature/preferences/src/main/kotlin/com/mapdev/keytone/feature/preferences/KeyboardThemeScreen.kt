package com.mapdev.keytone.feature.preferences

import androidx.annotation.StringRes
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExperimentalMaterial3ExpressiveApi
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Slider
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.model.KeyShape
import com.mapdev.keytone.core.model.KeyboardColors
import com.mapdev.keytone.core.model.KeyboardTheme
import com.mapdev.keytone.core.model.keyboardColors
import com.mapdev.keytone.core.ui.components.DetailScaffold
import com.mapdev.keytone.core.ui.components.SectionTitle
import com.mapdev.keytone.core.ui.components.pressScale
import com.mapdev.keytone.core.ui.components.smoothSpring
import com.mapdev.keytone.keyboard.EnterAction
import com.mapdev.keytone.keyboard.KeyboardPage
import com.mapdev.keytone.keyboard.KeyboardStyle
import com.mapdev.keytone.keyboard.KeyboardView
import com.mapdev.keytone.keyboard.ShiftState
import com.mapdev.keytone.keyboard.contrast
import com.mapdev.keytone.keyboard.rememberKeyboardStyle
import com.mapdev.keytone.keyboard.sound
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

private const val ThemesPerRow = 3
private const val ReadableContrast = 3f
private const val EditorOpenMs = 350L
private val HueColors = (0..6).map { Color.hsv(it * 60f % 360f, 1f, 1f) }

private enum class ColorRole(@param:StringRes val label: Int) {
    Background(R.string.color_background),
    Key(R.string.color_keys),
    Text(R.string.color_letters),
    Accent(R.string.color_accent),
}

private fun KeyboardColors.get(role: ColorRole): Int = when (role) {
    ColorRole.Background -> background
    ColorRole.Key -> key
    ColorRole.Text -> text
    ColorRole.Accent -> accent
}

private fun KeyboardColors.with(role: ColorRole, color: Int): KeyboardColors = when (role) {
    ColorRole.Background -> copy(background = color)
    ColorRole.Key -> copy(key = color)
    ColorRole.Text -> copy(text = color)
    ColorRole.Accent -> copy(accent = color)
}

@Composable
fun KeyboardThemeScreen(
    onBack: () -> Unit,
    viewModel: KeyboardThemeViewModel = hiltViewModel(),
) {
    val settings by viewModel.settings.collectAsStateWithLifecycle()
    var draft by remember(settings.customKeyboardColors) {
        mutableStateOf(settings.customKeyboardColors)
    }
    val isCustom = settings.keyboardTheme == KeyboardTheme.Custom
    val style = rememberKeyboardStyle(
        colors = if (isCustom) draft else settings.keyboardColors,
        keyShape = settings.keyShape,
    )
    val scrollState = rememberScrollState()
    val scope = rememberCoroutineScope()
    LaunchedEffect(Unit) { viewModel.warmUp() }

    DetailScaffold(title = stringResource(R.string.keyboard_theme), onBack = onBack) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(top = padding.calculateTopPadding()),
        ) {
            Column(
                modifier = Modifier
                    .weight(1f)
                    .verticalScroll(scrollState)
                    .padding(horizontal = 16.dp),
            ) {
                Spacer(Modifier.height(16.dp))
                ThemeGrid(
                    selected = settings.keyboardTheme,
                    keyShape = settings.keyShape,
                    customColors = draft,
                    onSelect = { theme ->
                        val seed = style.toColors()
                        viewModel.update {
                            it.copy(
                                keyboardTheme = theme,
                                customKeyboardColors = it.customKeyboardColors
                                    ?: seed.takeIf { theme == KeyboardTheme.Custom },
                            )
                        }
                        if (theme == KeyboardTheme.Custom) {
                            scope.launch {
                                delay(EditorOpenMs)
                                scrollState.animateScrollTo(scrollState.maxValue, smoothSpring())
                            }
                        }
                    },
                )
                SectionTitle(stringResource(R.string.key_shape))
                Row(
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    modifier = Modifier.selectableGroup(),
                ) {
                    KeyShape.entries.forEach { shape ->
                        FilterChip(
                            selected = shape == settings.keyShape,
                            onClick = { viewModel.update { it.copy(keyShape = shape) } },
                            label = { Text(stringResource(shape.label)) },
                        )
                    }
                }
                AnimatedVisibility(
                    visible = isCustom && draft != null,
                    enter = expandVertically(smoothSpring()) + fadeIn(),
                    exit = shrinkVertically(smoothSpring()) + fadeOut(),
                ) {
                    draft?.let { colors ->
                        ColorEditor(
                            colors = colors,
                            onChange = { draft = it },
                            onCommit = {
                                val value = draft
                                viewModel.update { it.copy(customKeyboardColors = value) }
                            },
                        )
                    }
                }
                Spacer(Modifier.height(24.dp))
            }
            KeyboardView(
                page = KeyboardPage.Letters,
                shift = ShiftState.Off,
                enterAction = EnterAction.NewLine,
                language = settings.typingLanguage,
                numberRow = false,
                showPopup = settings.keyPopup,
                style = style,
                onPress = { viewModel.pressKey(it.sound(), up = false) },
                onRelease = { viewModel.pressKey(it.sound(), up = true) },
                onAction = {},
                onLongPress = { false },
            )
        }
    }
}

@Composable
private fun ThemeGrid(
    selected: KeyboardTheme,
    keyShape: KeyShape,
    customColors: KeyboardColors?,
    onSelect: (KeyboardTheme) -> Unit,
) {
    Column(
        verticalArrangement = Arrangement.spacedBy(12.dp),
        modifier = Modifier.selectableGroup(),
    ) {
        KeyboardTheme.entries.chunked(ThemesPerRow).forEach { themes ->
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                themes.forEach { theme ->
                    val colors = if (theme == KeyboardTheme.Custom) customColors else theme.colors
                    KeyboardThemeCard(
                        label = stringResource(theme.label),
                        style = rememberKeyboardStyle(colors, keyShape),
                        isSelected = theme == selected,
                        onClick = { onSelect(theme) },
                        modifier = Modifier.weight(1f),
                    )
                }
                repeat(ThemesPerRow - themes.size) { Spacer(Modifier.weight(1f)) }
            }
        }
    }
}

@Composable
private fun KeyboardThemeCard(
    label: String,
    style: KeyboardStyle,
    isSelected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val colors = MaterialTheme.colorScheme
    val interactionSource = remember { MutableInteractionSource() }
    val border by animateColorAsState(
        targetValue = if (isSelected) colors.primary else colors.outlineVariant,
        label = "ThemeBorder",
    )
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(6.dp),
        modifier = modifier,
    ) {
        Surface(
            selected = isSelected,
            onClick = onClick,
            shape = MaterialTheme.shapes.large,
            color = style.background,
            border = BorderStroke(if (isSelected) 3.dp else 1.dp, border),
            interactionSource = interactionSource,
            modifier = Modifier
                .fillMaxWidth()
                .height(72.dp)
                .pressScale(interactionSource)
                .semantics {
                    contentDescription = label
                    role = Role.RadioButton
                },
        ) {
            MiniKeyboard(style, Modifier.padding(12.dp))
        }
        Text(
            text = label,
            style = MaterialTheme.typography.labelMedium,
            color = if (isSelected) colors.primary else colors.onSurface,
            textAlign = TextAlign.Center,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
        )
    }
}

@Composable
private fun MiniKeyboard(style: KeyboardStyle, modifier: Modifier = Modifier) {
    Canvas(modifier.fillMaxSize()) {
        val gap = 3.dp.toPx()
        val keyHeight = (size.height - gap * 2) / 3
        val radius = CornerRadius(keyHeight / 4)
        fun row(index: Int, weights: List<Pair<Float, Color>>) {
            val unit = (size.width - gap * (weights.size - 1)) / weights.sumOf { it.first.toDouble() }.toFloat()
            var x = 0f
            weights.forEach { (weight, color) ->
                drawRoundRect(
                    color = color,
                    topLeft = Offset(x, index * (keyHeight + gap)),
                    size = Size(unit * weight, keyHeight),
                    cornerRadius = radius,
                )
                x += unit * weight + gap
            }
        }
        row(0, List(6) { 1f to style.key })
        row(1, listOf(1.4f to style.functionKey) + List(3) { 1f to style.key } + (1.4f to style.functionKey))
        row(2, listOf(1f to style.functionKey, 3f to style.key, 1.4f to style.accent))
        drawCircle(
            color = style.text,
            radius = keyHeight / 6,
            center = Offset(size.width / 2, keyHeight * 1.5f + gap),
        )
    }
}

@OptIn(ExperimentalMaterial3ExpressiveApi::class)
@Composable
private fun ColorEditor(
    colors: KeyboardColors,
    onChange: (KeyboardColors) -> Unit,
    onCommit: () -> Unit,
) {
    var role by rememberSaveable { mutableStateOf(ColorRole.Background) }
    var hsv by remember(role) { mutableStateOf(colors.get(role).toHsv()) }
    fun change(value: Hsv) {
        hsv = value
        onChange(colors.with(role, value.toColor().toArgb()))
    }
    Column {
        SectionTitle(stringResource(R.string.your_colors))
        Surface(
            shape = MaterialTheme.shapes.largeIncreased,
            color = MaterialTheme.colorScheme.surfaceContainer,
        ) {
            Column(
                verticalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier.padding(16.dp),
            ) {
                Row(modifier = Modifier.selectableGroup()) {
                    ColorRole.entries.forEach { entry ->
                        ColorWell(
                            label = stringResource(entry.label),
                            color = Color(colors.get(entry)),
                            isSelected = entry == role,
                            onClick = { role = entry },
                            modifier = Modifier.weight(1f),
                        )
                    }
                }
                ColorSlider(
                    label = stringResource(R.string.color_hue),
                    value = hsv.hue / 360f,
                    colors = HueColors,
                    onValueChange = { change(hsv.copy(hue = it * 360f)) },
                    onCommit = onCommit,
                )
                ColorSlider(
                    label = stringResource(R.string.color_saturation),
                    value = hsv.saturation,
                    colors = listOf(
                        hsv.copy(saturation = 0f).toColor(),
                        hsv.copy(saturation = 1f).toColor(),
                    ),
                    onValueChange = { change(hsv.copy(saturation = it)) },
                    onCommit = onCommit,
                )
                ColorSlider(
                    label = stringResource(R.string.color_brightness),
                    value = hsv.value,
                    colors = listOf(Color.Black, hsv.copy(value = 1f).toColor()),
                    onValueChange = { change(hsv.copy(value = it)) },
                    onCommit = onCommit,
                )
                AnimatedVisibility(
                    visible = contrast(Color(colors.text), Color(colors.key)) < ReadableContrast,
                ) {
                    Text(
                        text = stringResource(R.string.color_low_contrast),
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.error,
                    )
                }
            }
        }
    }
}

@Composable
private fun ColorWell(
    label: String,
    color: Color,
    isSelected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val colors = MaterialTheme.colorScheme
    val interactionSource = remember { MutableInteractionSource() }
    Surface(
        selected = isSelected,
        onClick = onClick,
        shape = MaterialTheme.shapes.medium,
        color = if (isSelected) colors.secondaryContainer else Color.Transparent,
        interactionSource = interactionSource,
        modifier = modifier.pressScale(interactionSource),
    ) {
        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(4.dp),
            modifier = Modifier.padding(vertical = 8.dp),
        ) {
            Box(
                Modifier
                    .size(36.dp)
                    .background(color, CircleShape)
                    .border(1.dp, colors.outline, CircleShape),
            )
            Text(text = label, style = MaterialTheme.typography.labelMedium, maxLines = 1)
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun ColorSlider(
    label: String,
    value: Float,
    colors: List<Color>,
    onValueChange: (Float) -> Unit,
    onCommit: () -> Unit,
) {
    Column {
        Text(text = label, style = MaterialTheme.typography.labelMedium)
        Slider(
            value = value,
            onValueChange = onValueChange,
            onValueChangeFinished = onCommit,
            track = {
                Box(
                    Modifier
                        .fillMaxWidth()
                        .height(16.dp)
                        .background(Brush.horizontalGradient(colors), CircleShape),
                )
            },
            modifier = Modifier.semantics { contentDescription = label },
        )
    }
}

private data class Hsv(val hue: Float, val saturation: Float, val value: Float) {
    fun toColor(): Color = Color.hsv(hue.coerceIn(0f, 360f), saturation, value)
}

private fun Int.toHsv(): Hsv {
    val result = FloatArray(3)
    android.graphics.Color.colorToHSV(this, result)
    return Hsv(result[0], result[1], result[2])
}

@get:StringRes
private val KeyShape.label: Int
    get() = when (this) {
        KeyShape.Square -> R.string.key_shape_square
        KeyShape.Soft -> R.string.key_shape_soft
        KeyShape.Round -> R.string.key_shape_round
    }

@get:StringRes
internal val KeyboardTheme.label: Int
    get() = when (this) {
        KeyboardTheme.App -> R.string.keyboard_theme_app
        KeyboardTheme.Cloud -> R.string.keyboard_theme_cloud
        KeyboardTheme.Graphite -> R.string.keyboard_theme_graphite
        KeyboardTheme.Beige -> R.string.keyboard_theme_beige
        KeyboardTheme.Sakura -> R.string.keyboard_theme_sakura
        KeyboardTheme.Matcha -> R.string.keyboard_theme_matcha
        KeyboardTheme.Lavender -> R.string.keyboard_theme_lavender
        KeyboardTheme.Ocean -> R.string.keyboard_theme_ocean
        KeyboardTheme.Neon -> R.string.keyboard_theme_neon
        KeyboardTheme.Espresso -> R.string.keyboard_theme_espresso
        KeyboardTheme.Custom -> R.string.keyboard_theme_custom
    }
