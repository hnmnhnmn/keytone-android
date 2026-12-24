package com.mapdev.keytone.feature.builds

import androidx.compose.foundation.Canvas
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.lerp
import com.mapdev.keytone.core.model.KeyboardBuild
import com.mapdev.keytone.core.model.Material

object BuildLayer {
    const val Case = 0
    const val Foam = 1
    const val Plate = 2
    const val Switches = 3
    const val Keycaps = 4
    const val Count = 5
    const val Spread = 0.9f
}

private const val BoardWidth = 11f
private const val BoardDepth = 5f
private const val Wall = 0.3f
private const val CaseHeight = 1.05f
private const val RightX = 0.92f
private const val RightY = 0.22f
private const val FrontX = 0.55f
private const val FrontY = 0.42f
private const val StackHeight = 2.4f

private val letterRow = List(10) { 1f }
private val rows = listOf(letterRow, letterRow, letterRow, listOf(1.5f, 1.5f, 4f, 1.5f, 1.5f))

@Composable
fun BuildArt(
    build: KeyboardBuild,
    switchColor: Color,
    modifier: Modifier = Modifier,
    spread: Float = 0f,
    lift: (Int) -> Float = { 0f },
) {
    val accent = MaterialTheme.colorScheme.primary
    val path = remember { Path() }
    Canvas(modifier) {
        val unit = minOf(
            size.width / (BoardWidth * RightX + BoardDepth * FrontX),
            size.height / (BoardWidth * RightY + BoardDepth * FrontY + StackHeight + spread),
        )
        val width = (BoardWidth * RightX + BoardDepth * FrontX) * unit
        val height = (BoardWidth * RightY + BoardDepth * FrontY) * unit
        val origin = Offset(
            x = (size.width - width) / 2 + BoardDepth * FrontX * unit,
            y = size.height - height - (size.height - height - (StackHeight + spread) * unit) / 2,
        )
        Blocks(this, path, origin, unit).drawBoard(build, switchColor, accent, lift)
    }
}

private class Blocks(
    private val scope: DrawScope,
    private val path: Path,
    private val origin: Offset,
    private val unit: Float,
) {
    fun drawBoard(
        build: KeyboardBuild,
        switchColor: Color,
        accent: Color,
        lift: (Int) -> Float,
    ) {
        val case = caseColor(build.case.material)
        val right = BoardWidth
        val front = BoardDepth
        block(0f, 0f, right, front, 0f, 0.25f, case)
        block(0f, 0f, right, Wall, 0.25f, CaseHeight, case)
        block(0f, Wall, Wall, front - Wall, 0.25f, CaseHeight, case)

        if (build.foam > 0) {
            val z = 0.3f + lift(BuildLayer.Foam)
            val thickness = 0.08f + 0.03f * build.foam
            block(Wall, Wall, right - Wall, front - Wall, z, z + thickness, FoamColor)
        }
        val plateZ = 0.75f + lift(BuildLayer.Plate)
        val plate = materialColor(build.plate.material)
        block(Wall, Wall, right - Wall, front - Wall, plateZ, plateZ + 0.1f, plate)

        val switchZ = 0.85f + lift(BuildLayer.Switches)
        eachKey { x, y, width, _, _ ->
            val center = x + width / 2
            block(center - 0.36f, y + 0.14f, center + 0.36f, y + 0.86f, switchZ, switchZ + 0.3f, HousingColor)
            block(center - 0.14f, y + 0.36f, center + 0.14f, y + 0.64f, switchZ + 0.3f, switchZ + 0.55f, switchColor)
        }

        block(right - Wall, Wall, right, front - Wall, 0.25f, CaseHeight, case)
        block(0f, front - Wall, right, front, 0.25f, CaseHeight, case)

        val capZ = 1.2f + lift(BuildLayer.Keycaps)
        val capHeight = (build.keycap.height * 62).toFloat()
        val cap = capColor(build.keycap.material)
        eachKey { x, y, width, row, column ->
            val isAccent = row == rows.lastIndex && column == rows[row].lastIndex || row + column == 0
            block(
                x + 0.05f, y + 0.05f, x + width - 0.05f, y + 0.95f,
                capZ, capZ + capHeight,
                if (isAccent) accent else cap,
                inset = 0.13f,
            )
        }
    }

    private inline fun eachKey(draw: (Float, Float, Float, Int, Int) -> Unit) {
        rows.forEachIndexed { row, widths ->
            var x = 0.5f
            widths.forEachIndexed { column, width ->
                draw(x, 0.5f + row, width, row, column)
                x += width
            }
        }
    }

    private fun block(
        x0: Float,
        y0: Float,
        x1: Float,
        y1: Float,
        z0: Float,
        z1: Float,
        color: Color,
        inset: Float = 0f,
    ) {
        face(
            point(x1, y0, z0),
            point(x1, y1, z0),
            point(x1 - inset, y1 - inset, z1),
            point(x1 - inset, y0 + inset, z1),
            shade(color, 0.42f),
        )
        face(
            point(x0, y1, z0),
            point(x1, y1, z0),
            point(x1 - inset, y1 - inset, z1),
            point(x0 + inset, y1 - inset, z1),
            shade(color, 0.22f),
        )
        face(
            point(x0 + inset, y0 + inset, z1),
            point(x1 - inset, y0 + inset, z1),
            point(x1 - inset, y1 - inset, z1),
            point(x0 + inset, y1 - inset, z1),
            color,
        )
    }

    private fun face(a: Offset, b: Offset, c: Offset, d: Offset, color: Color) {
        path.rewind()
        path.moveTo(a.x, a.y)
        path.lineTo(b.x, b.y)
        path.lineTo(c.x, c.y)
        path.lineTo(d.x, d.y)
        path.close()
        scope.drawPath(path, color)
    }

    private fun point(x: Float, y: Float, z: Float) = Offset(
        x = origin.x + (x * RightX - y * FrontX) * unit,
        y = origin.y + (x * RightY + y * FrontY - z) * unit,
    )

    private fun shade(color: Color, amount: Float) =
        lerp(color, Color.Black.copy(alpha = color.alpha), amount)
}

private val FoamColor = Color(0xFF3A3F47)
private val HousingColor = Color(0xFFD9DDE3)

private fun caseColor(material: Material): Color = when (material) {
    Material.Abs -> Color(0xFF565C66)
    else -> materialColor(material)
}

private fun capColor(material: Material): Color = when (material) {
    Material.Abs -> Color(0xFFF1EADB)
    Material.Ceramic -> Color(0xFFFBFCFF)
    else -> Color(0xFFE3E4E8)
}

private fun materialColor(material: Material): Color = when (material) {
    Material.Polycarbonate -> Color(0xB3DCE6F0)
    Material.Acrylic -> Color(0x99B9DDF5)
    Material.Wood -> Color(0xFF9A6A43)
    Material.Aluminium -> Color(0xFFA9B1BC)
    Material.Brass -> Color(0xFFC9A24B)
    Material.Steel -> Color(0xFF87909B)
    Material.CarbonFiber -> Color(0xFF2B2E33)
    Material.Fr4 -> Color(0xFF3F7A58)
    Material.Pom -> Color(0xFFF2F2EE)
    Material.Ceramic -> Color(0xFFFBFCFF)
    Material.Abs, Material.Pbt -> Color(0xFFE3E4E8)
}
