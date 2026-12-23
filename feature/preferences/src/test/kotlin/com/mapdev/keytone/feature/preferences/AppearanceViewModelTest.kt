package com.mapdev.keytone.feature.preferences

import com.mapdev.keytone.core.data.Appearance
import com.mapdev.keytone.core.data.AppearanceRepository
import dev.sautao.productbase.core.common.ThemeMode
import dev.sautao.productbase.core.testing.MainDispatcherRule
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.test.advanceUntilIdle
import kotlinx.coroutines.test.runTest
import org.junit.Assert.assertEquals
import org.junit.Rule
import org.junit.Test

class AppearanceViewModelTest {
    @get:Rule
    val mainDispatcher = MainDispatcherRule()

    @Test
    fun savesTheChosenAppearance() = runTest {
        val viewModel = AppearanceViewModel(FakeAppearanceRepository())
        viewModel.setThemeMode(ThemeMode.LIGHT)
        viewModel.setPureDark(true)
        advanceUntilIdle()
        assertEquals(Appearance(ThemeMode.LIGHT, isPureDark = true), viewModel.appearance.value)
    }
}

private class FakeAppearanceRepository : AppearanceRepository {
    override val appearance = MutableStateFlow(Appearance())

    override suspend fun awaitLoaded() = Unit

    override suspend fun setThemeMode(themeMode: ThemeMode) =
        appearance.update { it.copy(themeMode = themeMode) }

    override suspend fun setPureDark(isPureDark: Boolean) =
        appearance.update { it.copy(isPureDark = isPureDark) }
}
