package com.mapdev.keytone

import android.app.Application
import coil.ImageLoader
import coil.ImageLoaderFactory
import dagger.hilt.android.HiltAndroidApp

private const val ImageFadeMs = 180

@HiltAndroidApp
class KeytoneApplication : Application(), ImageLoaderFactory {
    override fun newImageLoader(): ImageLoader = ImageLoader.Builder(this)
        .crossfade(ImageFadeMs)
        .respectCacheHeaders(false)
        .build()
}
