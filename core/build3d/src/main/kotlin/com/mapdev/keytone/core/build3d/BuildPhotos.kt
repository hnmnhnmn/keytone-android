package com.mapdev.keytone.core.build3d

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.os.Handler
import android.os.Looper
import android.util.Base64
import android.view.View
import android.webkit.JavascriptInterface
import android.webkit.WebView
import androidx.collection.LruCache
import androidx.compose.animation.Crossfade
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.size
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Keyboard
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.unit.dp
import com.mapdev.keytone.core.model.KeyboardBuild
import dagger.hilt.android.qualifiers.ApplicationContext
import dev.sautao.productbase.core.common.log.Logger
import java.io.File
import java.security.MessageDigest
import javax.inject.Inject
import javax.inject.Singleton
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeoutOrNull

private const val PhotoWidth = 640
private const val PhotoHeight = 452
private const val PhotosInMemory = 24
private const val PhotoTimeoutMs = 10_000L
private const val IdleMs = 4_000L

@Singleton
class BuildPhotos @Inject constructor(
    @param:ApplicationContext private val context: Context,
    private val logger: Logger,
) {
    private val mainHandler = Handler(Looper.getMainLooper())
    private val memory = LruCache<String, Bitmap>(PhotosInMemory)
    private val camera = Mutex()
    private var view: WebView? = null
    private var ready = CompletableDeferred<Unit>()
    private var photo = CompletableDeferred<String>()
    private var requestId = 0
    private val close = Runnable(::destroy)

    private val folder by lazy {
        val version = context.packageManager.getPackageInfo(context.packageName, 0).lastUpdateTime
        val root = File(context.cacheDir, "build-photos")
        root.listFiles()?.filter { it.name != "$version" }?.forEach { it.deleteRecursively() }
        File(root, "$version").apply { mkdirs() }
    }

    fun inMemory(build: KeyboardBuild): Bitmap? = memory[key(BuildLook.toJson(build))]

    suspend fun saved(build: KeyboardBuild): Bitmap? = saved(key(BuildLook.toJson(build)))

    suspend fun load(build: KeyboardBuild): Bitmap? {
        val look = BuildLook.toJson(build)
        val key = key(look)
        return saved(key) ?: camera.withLock {
            saved(key) ?: withContext(Dispatchers.Main.immediate) { take(look) }?.let { store(key, it) }
        }
    }

    private suspend fun saved(key: String): Bitmap? = memory[key] ?: withContext(Dispatchers.IO) {
        File(folder, key).takeIf(File::exists)?.let { BitmapFactory.decodeFile(it.path) }
    }?.also { memory.put(key, it) }

    private suspend fun take(look: String): String? {
        mainHandler.removeCallbacks(close)
        try {
            val current = view ?: runCatching(::createWebView)
                .onFailure { logger.w("BuildPhotos", "WebView is unavailable", it) }
                .getOrNull() ?: return null
            view = current
            val result = withTimeoutOrNull(PhotoTimeoutMs) {
                ready.await()
                photo = CompletableDeferred()
                val id = ++requestId
                current.evaluateJavascript(
                    "builder3d.photo($id, $look, $PhotoWidth, $PhotoHeight)",
                    null,
                )
                photo.await()
            }
            if (result == null) {
                logger.w("BuildPhotos", "The model was not drawn in time")
                destroy()
            }
            return result
        } finally {
            mainHandler.postDelayed(close, IdleMs)
        }
    }

    private suspend fun store(key: String, data: String): Bitmap? = withContext(Dispatchers.IO) {
        val bytes = Base64.decode(data.substringAfter(','), Base64.DEFAULT)
        val bitmap = BitmapFactory.decodeByteArray(bytes, 0, bytes.size) ?: return@withContext null
        val partial = File(folder, "$key.part")
        runCatching {
            partial.writeBytes(bytes)
            partial.renameTo(File(folder, key))
        }.onFailure { logger.w("BuildPhotos", "Cannot keep the photo", it) }
        bitmap
    }?.also { memory.put(key, it) }

    private fun createWebView() = WebView(context).apply {
        ready = CompletableDeferred()
        measure(
            View.MeasureSpec.makeMeasureSpec(PhotoWidth, View.MeasureSpec.EXACTLY),
            View.MeasureSpec.makeMeasureSpec(PhotoHeight, View.MeasureSpec.EXACTLY),
        )
        layout(0, 0, PhotoWidth, PhotoHeight)
        loadBuilder(Host(), ::destroy)
    }

    private fun destroy() {
        mainHandler.removeCallbacks(close)
        view?.destroy()
        view = null
    }

    private fun key(look: String) = MessageDigest.getInstance("SHA-256")
        .digest(look.toByteArray())
        .joinToString("", limit = 16, truncated = "") { "%02x".format(it) }

    companion object {
        const val AspectRatio = PhotoWidth.toFloat() / PhotoHeight
    }

    private inner class Host {
        @JavascriptInterface
        fun onReady() {
            ready.complete(Unit)
        }

        @JavascriptInterface
        fun onPhoto(id: Int, data: String) {
            mainHandler.post { if (id == requestId) photo.complete(data) }
        }
    }
}

@Composable
fun BuildPhoto(
    photos: BuildPhotos,
    build: KeyboardBuild,
    modifier: Modifier = Modifier,
    canTake: Boolean = true,
) {
    var photo by remember(build) { mutableStateOf(photos.inMemory(build)) }
    LaunchedEffect(photos, build) {
        if (photo == null) photo = if (canTake) photos.load(build) else photos.saved(build)
    }
    Crossfade(targetState = photo, modifier = modifier, label = "BuildPhoto") { current ->
        Box(
            modifier = Modifier.fillMaxSize(),
            contentAlignment = Alignment.Center,
            propagateMinConstraints = current != null,
        ) {
            if (current == null) {
                Icon(
                    Icons.Rounded.Keyboard,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.outlineVariant,
                    modifier = Modifier.size(32.dp),
                )
            } else {
                Image(current.asImageBitmap(), contentDescription = null)
            }
        }
    }
}
