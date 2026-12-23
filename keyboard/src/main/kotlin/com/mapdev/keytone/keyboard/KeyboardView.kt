package com.mapdev.keytone.keyboard

import androidx.annotation.StringRes
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.automirrored.rounded.Backspace
import androidx.compose.material.icons.automirrored.rounded.KeyboardReturn
import androidx.compose.material.icons.automirrored.rounded.Send
import androidx.compose.material.icons.rounded.Check
import androidx.compose.material.icons.rounded.KeyboardCapslock
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.Upload
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.input.pointer.changedToDownIgnoreConsumed
import androidx.compose.ui.input.pointer.changedToUpIgnoreConsumed
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.onClick
import androidx.compose.ui.semantics.role
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.zIndex
import com.mapdev.keytone.core.model.TypingLanguage

private val PortraitRowHeight = 54.dp
private val LandscapeRowHeight = 40.dp
private val KeyboardMaxWidth = 720.dp
private val KeyGapX = 3.dp
private val KeyGapY = 4.dp
private val PopupHeight = 56.dp
private const val PopupStartScale = 0.6f
private const val PressedKeyScale = 0.93f
private val KeySpring = spring<Float>(dampingRatio = 0.6f, stiffness = Spring.StiffnessMedium)

@Composable
fun KeyboardView(
    page: KeyboardPage,
    shift: ShiftState,
    enterAction: EnterAction,
    language: TypingLanguage,
    numberRow: Boolean,
    showPopup: Boolean,
    style: KeyboardStyle,
    onPress: (PlacedKey) -> Unit,
    onRelease: (PlacedKey) -> Unit,
    onAction: (KeyAction) -> Unit,
    onLongPress: (KeyboardKey) -> Boolean,
    modifier: Modifier = Modifier,
) {
    val keys = remember(page, numberRow) {
        KeyboardLayouts.place(KeyboardLayouts.rows(page, numberRow))
    }
    val rowCount = keys.maxOf { it.row } + 1
    val configuration = LocalConfiguration.current
    val rowHeight = if (configuration.screenHeightDp < 480) LandscapeRowHeight else PortraitRowHeight
    val scope = rememberCoroutineScope()
    val currentKeys by rememberUpdatedState(keys)
    val currentPress by rememberUpdatedState(onPress)
    val currentRelease by rememberUpdatedState(onRelease)
    val currentAction by rememberUpdatedState(onAction)
    val currentLongPress by rememberUpdatedState(onLongPress)
    val handler = remember(scope) {
        KeyTouchHandler(
            scope = scope,
            onPress = { currentPress(it) },
            onRelease = { currentRelease(it) },
            onAction = { currentAction(it) },
            onLongPress = { currentLongPress(it) },
        )
    }
    DisposableEffect(handler) { onDispose(handler::cancel) }

    Box(
        contentAlignment = Alignment.TopCenter,
        modifier = modifier
            .fillMaxWidth()
            .background(style.background)
            .windowInsetsPadding(WindowInsets.navigationBars)
            .padding(horizontal = 3.dp, vertical = 6.dp),
    ) {
        BoxWithConstraints(
            modifier = Modifier
                .widthIn(max = KeyboardMaxWidth)
                .fillMaxWidth()
                .height(rowHeight * rowCount)
                .pointerInput(handler) {
                    awaitPointerEventScope {
                        while (true) {
                            val event = awaitPointerEvent()
                            event.changes.forEach { change ->
                                when {
                                    change.changedToDownIgnoreConsumed() ->
                                        KeyboardLayouts.hitTest(
                                            keys = currentKeys,
                                            x = change.position.x / size.width,
                                            y = change.position.y / size.height,
                                        )?.let { handler.down(change.id.value, it) }

                                    change.changedToUpIgnoreConsumed() ->
                                        handler.up(change.id.value)
                                }
                                change.consume()
                            }
                        }
                    }
                },
        ) {
            val fullWidth = maxWidth
            keys.forEach { placed ->
                key(placed) {
                    KeyCap(
                        placed = placed,
                        handler = handler,
                        shift = shift,
                        enterAction = enterAction,
                        language = language,
                        style = style,
                        onAction = onAction,
                        modifier = Modifier
                            .offset(x = fullWidth * placed.left, y = rowHeight * placed.row)
                            .size(fullWidth * (placed.right - placed.left), rowHeight)
                            .padding(horizontal = KeyGapX, vertical = KeyGapY),
                    )
                }
            }
            if (showPopup) KeyPopups(handler, shift, style, fullWidth, rowHeight)
        }
    }
}

@Composable
private fun KeyPopups(
    handler: KeyTouchHandler,
    shift: ShiftState,
    style: KeyboardStyle,
    fullWidth: Dp,
    rowHeight: Dp,
) {
    handler.pressed.forEach { (pointer, placed) ->
        val action = placed.key.action
        if (action is KeyAction.Text && placed.row > 0) {
            key(pointer) {
                KeyPopup(
                    text = action.char.withShift(shift),
                    placed = placed,
                    style = style,
                    fullWidth = fullWidth,
                    rowHeight = rowHeight,
                )
            }
        }
    }
}

@Composable
private fun KeyPopup(
    text: String,
    placed: PlacedKey,
    style: KeyboardStyle,
    fullWidth: Dp,
    rowHeight: Dp,
) {
    val width = (fullWidth * (placed.right - placed.left)).coerceAtLeast(48.dp)
    val x = (fullWidth * placed.center - width / 2).coerceIn(0.dp, fullWidth - width)
    val y = (rowHeight * placed.row - PopupHeight + KeyGapY).coerceAtLeast(0.dp)
    val scale = remember { Animatable(PopupStartScale) }
    LaunchedEffect(Unit) { scale.animateTo(1f, KeySpring) }
    Surface(
        shape = style.shape,
        color = style.pressed,
        contentColor = style.onPressed,
        shadowElevation = 4.dp,
        modifier = Modifier
            .offset(x = x, y = y)
            .size(width, PopupHeight)
            .zIndex(1f)
            .graphicsLayer {
                scaleX = scale.value
                scaleY = scale.value
                transformOrigin = TransformOrigin(0.5f, 1f)
            }
            .clearAndSetSemantics { },
    ) {
        Box(contentAlignment = Alignment.Center) {
            Text(text = text, style = MaterialTheme.typography.headlineMedium)
        }
    }
}

@Composable
private fun KeyCap(
    placed: PlacedKey,
    handler: KeyTouchHandler,
    shift: ShiftState,
    enterAction: EnterAction,
    language: TypingLanguage,
    style: KeyboardStyle,
    onAction: (KeyAction) -> Unit,
    modifier: Modifier = Modifier,
) {
    val action = placed.key.action
    val isPressed by remember(placed, handler) {
        derivedStateOf { handler.pressed.containsValue(placed) }
    }
    val scale by animateFloatAsState(
        targetValue = if (isPressed) PressedKeyScale else 1f,
        animationSpec = KeySpring,
        label = "KeyScale",
    )
    val isActiveShift = action == KeyAction.Shift && shift != ShiftState.Off
    val container = when {
        isPressed && action != KeyAction.Enter -> style.pressed
        action == KeyAction.Enter || isActiveShift -> style.accent
        action is KeyAction.Text || action == KeyAction.Space -> style.key
        else -> style.functionKey
    }
    val content = when {
        isPressed && action != KeyAction.Enter -> style.onPressed
        action == KeyAction.Enter || isActiveShift -> style.onAccent
        else -> style.text
    }
    val label = keyLabel(action, shift, language)
    val description = keyDescription(action, enterAction, label)

    Box(
        contentAlignment = Alignment.Center,
        modifier = modifier
            .graphicsLayer {
                scaleX = scale
                scaleY = scale
            }
            .background(container, style.shape)
            .clearAndSetSemantics {
                contentDescription = description
                role = Role.Button
                onClick {
                    onAction(action)
                    true
                }
            },
    ) {
        val icon = keyIcon(action, shift, enterAction)
        if (icon != null) {
            Icon(
                imageVector = icon,
                contentDescription = null,
                tint = content,
                modifier = Modifier.size(22.dp),
            )
        } else {
            Text(
                text = label,
                style = if (action is KeyAction.Text) {
                    MaterialTheme.typography.titleLarge
                } else {
                    MaterialTheme.typography.labelLarge
                },
                color = if (action == KeyAction.Space && !isPressed) style.hint else content,
                textAlign = TextAlign.Center,
                maxLines = 1,
            )
        }
        placed.key.hint?.let { hint ->
            Text(
                text = hint.toString(),
                style = MaterialTheme.typography.labelSmall,
                color = if (isPressed) content else style.hint,
                modifier = Modifier
                    .align(Alignment.TopEnd)
                    .padding(end = 4.dp),
            )
        }
    }
}

@Composable
private fun keyLabel(
    action: KeyAction,
    shift: ShiftState,
    language: TypingLanguage,
): String = when (action) {
    is KeyAction.Text -> action.char.withShift(shift)
    KeyAction.Space -> stringResource(language.label)
    KeyAction.Language -> if (language == TypingLanguage.Vietnamese) "VI" else "EN"
    is KeyAction.Page -> when (action.page) {
        KeyboardPage.Letters -> "ABC"
        KeyboardPage.Symbols -> "?123"
        KeyboardPage.MoreSymbols -> "=\\<"
    }

    else -> ""
}

@Composable
private fun keyDescription(
    action: KeyAction,
    enterAction: EnterAction,
    label: String,
): String = when (action) {
    is KeyAction.Text -> label
    KeyAction.Shift -> stringResource(R.string.key_shift)
    KeyAction.Backspace -> stringResource(R.string.key_backspace)
    KeyAction.Space -> stringResource(R.string.key_space)
    KeyAction.Language -> stringResource(R.string.key_language)
    KeyAction.Enter -> stringResource(enterAction.label)
    is KeyAction.Page -> stringResource(
        if (action.page == KeyboardPage.Letters) R.string.key_letters else R.string.key_symbols,
    )
}

private fun keyIcon(
    action: KeyAction,
    shift: ShiftState,
    enterAction: EnterAction,
): ImageVector? = when (action) {
    KeyAction.Shift -> if (shift == ShiftState.Locked) {
        Icons.Rounded.KeyboardCapslock
    } else {
        Icons.Rounded.Upload
    }

    KeyAction.Backspace -> Icons.AutoMirrored.Rounded.Backspace
    KeyAction.Enter -> when (enterAction) {
        EnterAction.NewLine -> Icons.AutoMirrored.Rounded.KeyboardReturn
        EnterAction.Search -> Icons.Rounded.Search
        EnterAction.Send -> Icons.AutoMirrored.Rounded.Send
        EnterAction.Done -> Icons.Rounded.Check
        EnterAction.Go, EnterAction.Next -> Icons.AutoMirrored.Rounded.ArrowForward
    }

    else -> null
}

@get:StringRes
private val EnterAction.label: Int
    get() = when (this) {
        EnterAction.NewLine -> R.string.key_enter
        EnterAction.Go -> R.string.key_go
        EnterAction.Search -> R.string.key_search
        EnterAction.Send -> R.string.key_send
        EnterAction.Next -> R.string.key_next
        EnterAction.Done -> R.string.key_done
    }

@get:StringRes
val TypingLanguage.label: Int
    get() = when (this) {
        TypingLanguage.English -> R.string.typing_english
        TypingLanguage.Vietnamese -> R.string.typing_vietnamese
    }

private fun Char.withShift(shift: ShiftState): String =
    if (shift == ShiftState.Off) toString() else uppercaseChar().toString()
