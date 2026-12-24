package com.mapdev.keytone.core.build3d

import android.annotation.SuppressLint
import android.content.Context
import android.os.Handler
import android.os.Looper
import android.view.MotionEvent
import android.view.View
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.layout.Box
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.viewinterop.AndroidView
import com.mapdev.keytone.core.audio.KeyStroke
import com.mapdev.keytone.core.model.KeyboardBuild
import dagger.hilt.android.qualifiers.ApplicationContext
import dev.sautao.productbase.core.common.log.Logger
import javax.inject.Inject
import kotlinx.coroutines.delay
import org.json.JSONObject

private const val StartDelayMs = 350L
private const val ChangeDelayMs = 60L

class BuildStage @Inject constructor(
    @param:ApplicationContext private val context: Context,
    private val logger: Logger,
) {
    private val mainHandler = Handler(Looper.getMainLooper())
    private var look: String? = null
    private var isApart = false
    private var isReady = false

    var onTap: (String) -> Unit = {}
    var view by mutableStateOf<WebView?>(null)
        private set
    var isShown by mutableStateOf(false)
        private set
    var isTouched by mutableStateOf(false)
        private set

    fun create(canTouch: Boolean = true) {
        if (view != null) return
        view = runCatching { createWebView(canTouch) }
            .onFailure { logger.w("BuildStage", "WebView is unavailable", it) }
            .getOrNull()
    }

    fun show(build: KeyboardBuild) {
        val next = BuildLook.toJson(build)
        if (look == next) return
        look = next
        run("set($next)")
    }

    fun setApart(isApart: Boolean) {
        if (this.isApart == isApart) return
        this.isApart = isApart
        run("apart($isApart)")
    }

    fun play(stroke: KeyStroke) {
        val action = if (stroke.isDown) "press" else "release"
        run("$action(${JSONObject.quote(stroke.code)})")
    }

    fun destroy() {
        val current = view ?: return
        view = null
        isReady = false
        isShown = false
        look = null
        isApart = false
        (current.parent as? ViewGroup)?.removeView(current)
        current.destroy()
    }

    private fun run(call: String) {
        if (isReady) view?.evaluateJavascript("builder3d.$call", null)
    }

    private fun createWebView(canTouch: Boolean): WebView = StageWebView(
        context,
        onTouch = { isTouched = true }.takeIf { canTouch },
    ).apply {
        layoutParams = FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT,
            ViewGroup.LayoutParams.MATCH_PARENT,
        )
        setBackgroundColor(android.graphics.Color.TRANSPARENT)
        isFocusable = false
        isFocusableInTouchMode = false
        isVerticalScrollBarEnabled = false
        isHorizontalScrollBarEnabled = false
        isHapticFeedbackEnabled = false
        overScrollMode = View.OVER_SCROLL_NEVER
        importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS
        loadBuilder(Host(), ::destroy)
    }

    private inner class Host {
        @JavascriptInterface
        fun onReady() {
            mainHandler.post {
                isReady = true
                look?.let { run("set($it)") }
                if (isApart) run("apart(true)")
            }
        }

        @JavascriptInterface
        fun onShown() {
            mainHandler.post { if (isReady) isShown = true }
        }

        @JavascriptInterface
        fun onTap(code: String) {
            mainHandler.post { this@BuildStage.onTap(code) }
        }

        @JavascriptInterface
        fun onLost() {
            mainHandler.post(::destroy)
        }
    }

    private class StageWebView(
        context: Context,
        private val onTouch: (() -> Unit)?,
    ) : WebView(context) {
        @SuppressLint("ClickableViewAccessibility")
        override fun onTouchEvent(event: MotionEvent): Boolean {
            if (onTouch == null) return false
            if (event.actionMasked == MotionEvent.ACTION_DOWN) {
                parent?.requestDisallowInterceptTouchEvent(true)
                onTouch()
            }
            return super.onTouchEvent(event)
        }
    }
}

@SuppressLint("SetJavaScriptEnabled", "JavascriptInterface")
internal fun WebView.loadBuilder(host: Any, onGone: () -> Unit) {
    settings.javaScriptEnabled = true
    settings.blockNetworkLoads = true
    webViewClient = object : WebViewClient() {
        override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean {
            onGone()
            return true
        }
    }
    addJavascriptInterface(host, "host")
    loadUrl("file:///android_asset/builder3d/index.html")
}

@Composable
fun BuildStageView(
    stage: BuildStage,
    build: KeyboardBuild,
    isApart: Boolean,
    modifier: Modifier = Modifier,
    canTouch: Boolean = true,
    placeholder: @Composable () -> Unit,
) {
    LaunchedEffect(stage) {
        delay(StartDelayMs)
        stage.create(canTouch)
    }
    DisposableEffect(stage) { onDispose(stage::destroy) }
    LaunchedEffect(stage, build, stage.view) {
        delay(ChangeDelayMs)
        stage.show(build)
    }
    LaunchedEffect(stage, isApart, stage.view) { stage.setApart(isApart) }
    val visibility by animateFloatAsState(
        targetValue = if (stage.isShown) 1f else 0f,
        label = "BuildStage",
    )
    Box(modifier = modifier, propagateMinConstraints = true) {
        if (visibility < 1f) {
            Box(Modifier.graphicsLayer { alpha = 1f - visibility }, propagateMinConstraints = true) {
                placeholder()
            }
        }
        stage.view?.let { view ->
            AndroidView(
                factory = { view },
                modifier = Modifier
                    .matchParentSize()
                    .graphicsLayer { alpha = visibility },
            )
        }
    }
}
