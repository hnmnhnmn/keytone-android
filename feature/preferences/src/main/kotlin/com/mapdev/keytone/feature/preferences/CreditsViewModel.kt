package com.mapdev.keytone.feature.preferences

import androidx.lifecycle.ViewModel
import com.mapdev.keytone.core.data.SoundCatalogRepository
import com.mapdev.keytone.core.model.SoundCatalog
import dagger.hilt.android.lifecycle.HiltViewModel
import javax.inject.Inject
import kotlinx.coroutines.flow.StateFlow

@HiltViewModel
class CreditsViewModel @Inject constructor(
    catalogRepository: SoundCatalogRepository,
) : ViewModel() {
    val catalog: StateFlow<SoundCatalog> = catalogRepository.catalog
}
