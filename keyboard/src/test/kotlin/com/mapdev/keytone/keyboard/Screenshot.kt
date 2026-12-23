package com.mapdev.keytone.keyboard

import android.app.Activity
import android.graphics.Bitmap
import android.graphics.Canvas
import java.io.File

fun Activity.saveScreenshot(name: String) {
    val view = window.decorView
    val image = Bitmap.createBitmap(view.width, view.height, Bitmap.Config.ARGB_8888)
    view.draw(Canvas(image))
    val file = File("../.check/$name.png").apply { parentFile?.mkdirs() }
    file.outputStream().use { image.compress(Bitmap.CompressFormat.PNG, 100, it) }
}
