package com.mapdev.keytone.feature.preferences

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.mapdev.keytone.core.data.Appearance
import com.mapdev.keytone.core.data.AppearanceRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import dev.sautao.productbase.core.common.ThemeMode
import javax.inject.Inject
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch

@HiltViewModel
class AppearanceViewModel @Inject constructor(
    private val appearanceRepository: AppearanceRepository,
) : ViewModel() {
    val appearance: StateFlow<Appearance> = appearanceRepository.appearance

    fun setThemeMode(themeMode: ThemeMode) {
        viewModelScope.launch { appearanceRepository.setThemeMode(themeMode) }
    }

    fun setPureDark(isPureDark: Boolean) {
        viewModelScope.launch { appearanceRepository.setPureDark(isPureDark) }
    }
}
