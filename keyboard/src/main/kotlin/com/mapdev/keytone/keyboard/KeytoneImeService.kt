package com.mapdev.keytone.keyboard

import android.inputmethodservice.InputMethodService
import android.view.HapticFeedbackConstants
import android.view.KeyEvent
import android.view.View
import android.view.inputmethod.EditorInfo
import android.view.inputmethod.InputMethodManager
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.ComposeView
import androidx.compose.ui.platform.ViewCompositionStrategy
import androidx.core.view.WindowCompat
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.audio.KeyMap
import com.mapdev.keytone.core.audio.KeySound
import com.mapdev.keytone.core.audio.SoundController
import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.data.AppearanceRepository
import com.mapdev.keytone.core.model.AppSettings
import com.mapdev.keytone.core.model.TypingLanguage
import com.mapdev.keytone.core.model.keyboardColors
import com.mapdev.keytone.core.ui.theme.KeytoneTheme
import dagger.hilt.android.AndroidEntryPoint
import javax.inject.Inject
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch

@AndroidEntryPoint
class KeytoneImeService : InputMethodService() {
    @Inject
    lateinit var appearanceRepository: AppearanceRepository

    @Inject
    lateinit var settingsRepository: AppSettingsRepository

    @Inject
    lateinit var soundController: SoundController

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate)
    private val viewOwner = ImeViewOwner()
    private val controller = KeyboardController(connection = { currentInputConnection })
    private var settings = AppSettings()
    private var inputView: View? = null

    override fun onCreate() {
        super.onCreate()
        viewOwner.create()
        scope.launch {
            settingsRepository.settings.collect {
                settings = it
                controller.isVietnamese = it.typingLanguage == TypingLanguage.Vietnamese
                controller.autoCapitalize = it.autoCapitalize
            }
        }
    }

    override fun onCreateInputView(): View {
        window.window?.decorView?.let(viewOwner::attachTo)
        return ComposeView(this).also { view ->
            viewOwner.attachTo(view)
            inputView = view
            view.setViewCompositionStrategy(
                ViewCompositionStrategy.DisposeOnViewTreeLifecycleDestroyed,
            )
            view.setContent {
                val appearance by appearanceRepository.appearance.collectAsStateWithLifecycle()
                KeytoneTheme(appearance.themeMode, appearance.isPureDark) {
                    val state by settingsRepository.settings.collectAsStateWithLifecycle()
                    val style = rememberKeyboardStyle(state.keyboardColors, state.keyShape)
                    LaunchedEffect(Unit) { soundController.warmUp() }
                    LaunchedEffect(style.background) { matchNavigationBar(view, style.background) }
                    KeyboardView(
                        page = controller.page,
                        shift = controller.shift,
                        enterAction = controller.enterAction,
                        language = state.typingLanguage,
                        numberRow = state.numberRow,
                        showPopup = state.keyPopup,
                        style = style,
                        onPress = ::press,
                        onRelease = { soundController.press(it.sound(), up = true) },
                        onAction = ::perform,
                        onLongPress = ::longPress,
                    )
                }
            }
        }
    }

    override fun onStartInput(attribute: EditorInfo, restarting: Boolean) {
        super.onStartInput(attribute, restarting)
        controller.start(attribute)
    }

    override fun onStartInputView(editorInfo: EditorInfo, restarting: Boolean) {
        super.onStartInputView(editorInfo, restarting)
        viewOwner.show()
        soundController.warmUp()
    }

    override fun onWindowShown() {
        super.onWindowShown()
        soundController.holdAmbience(true)
    }

    override fun onWindowHidden() {
        super.onWindowHidden()
        soundController.holdAmbience(false)
        viewOwner.hide()
    }

    override fun onFinishInput() {
        super.onFinishInput()
        controller.finish()
    }

    override fun onUpdateSelection(
        oldSelStart: Int,
        oldSelEnd: Int,
        newSelStart: Int,
        newSelEnd: Int,
        candidatesStart: Int,
        candidatesEnd: Int,
    ) {
        super.onUpdateSelection(
            oldSelStart,
            oldSelEnd,
            newSelStart,
            newSelEnd,
            candidatesStart,
            candidatesEnd,
        )
        controller.onSelectionChanged(newSelStart, newSelEnd, candidatesEnd)
    }

    override fun onEvaluateFullscreenMode(): Boolean = false

    override fun onKeyDown(keyCode: Int, event: KeyEvent): Boolean {
        if (event.repeatCount == 0) playHardwareKey(keyCode, event, up = false)
        return super.onKeyDown(keyCode, event)
    }

    override fun onKeyUp(keyCode: Int, event: KeyEvent): Boolean {
        playHardwareKey(keyCode, event, up = true)
        return super.onKeyUp(keyCode, event)
    }

    override fun onDestroy() {
        soundController.holdAmbience(false)
        viewOwner.destroy()
        scope.cancel()
        inputView = null
        super.onDestroy()
    }

    private fun matchNavigationBar(view: View, background: Color) {
        val window = window.window ?: return
        WindowCompat.getInsetsController(window, view).isAppearanceLightNavigationBars =
            contrast(background, Color.Black) > contrast(background, Color.White)
    }

    private fun playHardwareKey(keyCode: Int, event: KeyEvent, up: Boolean) {
        if (event.device?.isVirtual != false) return
        controller.finishComposing()
        KeyMap.codeForKeyCode(keyCode)?.let { soundController.press(KeyMap.sound(it), up) }
    }

    private fun press(key: PlacedKey) {
        if (settings.haptics) {
            inputView?.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP)
        }
        soundController.press(key.sound(), up = false)
    }

    private fun perform(action: KeyAction) {
        controller.perform(action)
        if (action == KeyAction.Language) {
            scope.launch {
                settingsRepository.update {
                    it.copy(
                        typingLanguage = when (it.typingLanguage) {
                            TypingLanguage.English -> TypingLanguage.Vietnamese
                            TypingLanguage.Vietnamese -> TypingLanguage.English
                        },
                    )
                }
            }
        }
    }

    private fun longPress(key: KeyboardKey): Boolean {
        val hint = key.hint
        return when {
            hint != null -> {
                controller.perform(KeyAction.Text(hint))
                true
            }

            key.action == KeyAction.Language || key.action == KeyAction.Space -> {
                getSystemService(InputMethodManager::class.java).showInputMethodPicker()
                true
            }

            else -> false
        }
    }
}

fun PlacedKey.sound(): KeySound {
    val action = key.action
    val code = when (action) {
        is KeyAction.Text -> KeyMap.codeForChar(action.char)
        KeyAction.Space -> "Space"
        KeyAction.Enter -> "Enter"
        KeyAction.Backspace -> "Backspace"
        KeyAction.Shift -> "ShiftLeft"
        KeyAction.Language -> "MetaLeft"
        is KeyAction.Page -> "ControlLeft"
    }
    val isWide = action == KeyAction.Enter ||
        action == KeyAction.Backspace ||
        action == KeyAction.Shift
    return KeyMap.sound(code, center, isWide)
}
