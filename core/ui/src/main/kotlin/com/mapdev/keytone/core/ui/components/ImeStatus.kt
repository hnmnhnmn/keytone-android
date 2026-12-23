package com.mapdev.keytone.core.ui.components

import android.content.Context
import android.content.Intent
import android.os.Build
import android.provider.Settings
import android.view.inputmethod.InputMethodManager
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalWindowInfo
import androidx.lifecycle.compose.LifecycleResumeEffect
import kotlinx.coroutines.delay

@Immutable
data class ImeStatus(
    val isEnabled: Boolean,
    val isSelected: Boolean,
) {
    val isReady: Boolean get() = isEnabled && isSelected

    companion object {
        fun read(context: Context): ImeStatus {
            val manager = context.getSystemService(InputMethodManager::class.java)
            val isEnabled = manager.enabledInputMethodList.any {
                it.packageName == context.packageName
            }
            val selectedPackage = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
                manager.currentInputMethodInfo?.packageName
            } else {
                Settings.Secure.getString(
                    context.contentResolver,
                    Settings.Secure.DEFAULT_INPUT_METHOD,
                )?.substringBefore('/')
            }
            return ImeStatus(isEnabled, isEnabled && selectedPackage == context.packageName)
        }
    }
}

@Composable
fun rememberImeStatus(): ImeStatus {
    val context = LocalContext.current
    val isFocused = LocalWindowInfo.current.isWindowFocused
    var status by remember { mutableStateOf(ImeStatus.read(context)) }
    LifecycleResumeEffect(context) {
        status = ImeStatus.read(context)
        onPauseOrDispose { }
    }
    LaunchedEffect(isFocused) {
        repeat(StatusReads) {
            status = ImeStatus.read(context)
            delay(StatusReadIntervalMs)
        }
    }
    return status
}

fun Context.openInputMethodSettings() {
    startActivity(
        Intent(Settings.ACTION_INPUT_METHOD_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
    )
}

fun Context.showInputMethodPicker() {
    getSystemService(InputMethodManager::class.java).showInputMethodPicker()
}

private const val StatusReads = 4
private const val StatusReadIntervalMs = 300L
