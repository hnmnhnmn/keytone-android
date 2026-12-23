package com.mapdev.keytone.feature.feed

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
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.viewinterop.AndroidView
import com.mapdev.keytone.core.audio.KeyStroke
import com.mapdev.keytone.core.model.Board
import dagger.hilt.android.qualifiers.ApplicationContext
import dev.sautao.productbase.core.common.log.Logger
import javax.inject.Inject
import kotlinx.coroutines.delay
import org.json.JSONArray
import org.json.JSONObject

private const val StartDelayMs = 350L
private val PictureBackground = Color(0xFFF3F3F3)

class BoardStage @Inject constructor(
    @param:ApplicationContext private val context: Context,
    private val logger: Logger,
) {
    private val mainHandler = Handler(Looper.getMainLooper())
    private var webView: WebView? = null
    private var picture: String? = null
    private var isReady = false

    var isCreated by mutableStateOf(false)
        private set
    var shownPicture by mutableStateOf<String?>(null)
        private set

    fun create() {
        if (webView != null) return
        webView = runCatching(::createWebView)
            .onFailure { logger.w("BoardStage", "WebView is unavailable", it) }
            .getOrNull()
        isCreated = webView != null
    }

    fun show(container: ViewGroup, picture: String) {
        val view = webView ?: return
        if (view.parent === container && this.picture == picture) return
        if (view.parent !== container) {
            (view.parent as? ViewGroup)?.removeView(view)
            container.addView(view)
        }
        this.picture = picture
        shownPicture = null
        requestPicture()
    }

    fun leave(container: ViewGroup) {
        val view = webView ?: return
        if (view.parent !== container) return
        run("releaseAll()")
        container.removeView(view)
        picture = null
        shownPicture = null
    }

    fun play(stroke: KeyStroke) {
        val action = if (stroke.isDown) "press" else "release"
        run("$action(${JSONObject.quote(stroke.code)})")
    }

    fun type(codes: List<String>) = run("type(${JSONArray(codes)})")

    fun destroy() {
        val view = webView ?: return
        webView = null
        isCreated = false
        isReady = false
        picture = null
        shownPicture = null
        (view.parent as? ViewGroup)?.removeView(view)
        view.destroy()
    }

    private fun requestPicture() {
        picture?.let { run("show(${JSONObject.quote(it)})") }
    }

    private fun run(call: String) {
        if (isReady && picture != null) webView?.evaluateJavascript("board3d.$call", null)
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun createWebView(): WebView = PassiveWebView(context).apply {
        layoutParams = FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT,
            ViewGroup.LayoutParams.MATCH_PARENT,
        )
        setBackgroundColor(android.graphics.Color.TRANSPARENT)
        isFocusable = false
        isFocusableInTouchMode = false
        isVerticalScrollBarEnabled = false
        isHorizontalScrollBarEnabled = false
        importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS
        settings.javaScriptEnabled = true
        settings.blockNetworkLoads = true
        webViewClient = object : WebViewClient() {
            override fun onRenderProcessGone(
                view: WebView,
                detail: RenderProcessGoneDetail,
            ): Boolean {
                destroy()
                return true
            }
        }
        addJavascriptInterface(Host(), "host")
        loadUrl("file:///android_asset/board3d/index.html")
    }

    private inner class Host {
        @JavascriptInterface
        fun onReady() {
            mainHandler.post {
                isReady = true
                requestPicture()
            }
        }

        @JavascriptInterface
        fun onShown(id: String) {
            mainHandler.post { if (id == picture) shownPicture = id }
        }

        @JavascriptInterface
        fun onLost() {
            mainHandler.post(::destroy)
        }
    }

    private class PassiveWebView(context: Context) : WebView(context) {
        @SuppressLint("ClickableViewAccessibility")
        override fun onTouchEvent(event: MotionEvent): Boolean = false
    }
}

@Composable
fun BoardStageView(
    stage: BoardStage,
    board: Board,
    shape: Shape,
    modifier: Modifier = Modifier,
    placeholder: @Composable () -> Unit,
) {
    LaunchedEffect(stage) {
        if (!stage.isCreated) delay(StartDelayMs)
        stage.create()
    }
    val visibility by animateFloatAsState(
        targetValue = if (stage.shownPicture == board.picture) 1f else 0f,
        label = "BoardStage",
    )
    Box(modifier = modifier, propagateMinConstraints = true) {
        placeholder()
        if (stage.isCreated) {
            AndroidView(
                factory = ::FrameLayout,
                update = { stage.show(it, board.picture) },
                onRelease = stage::leave,
                modifier = Modifier
                    .matchParentSize()
                    .graphicsLayer { alpha = visibility }
                    .clip(shape)
                    .background(PictureBackground),
            )
        }
    }
}
