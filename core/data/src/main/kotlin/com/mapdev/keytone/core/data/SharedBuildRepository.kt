package com.mapdev.keytone.core.data

import com.mapdev.keytone.core.model.NamedBuild
import com.mapdev.keytone.core.model.SharedBuild
import kotlinx.coroutines.flow.StateFlow

interface SharedBuildRepository {
    val isAvailable: Boolean

    val builds: StateFlow<List<SharedBuild>?>

    suspend fun refresh()

    suspend fun publish(named: NamedBuild)

    suspend fun remove(id: String)

    suspend fun report(id: String)
}
