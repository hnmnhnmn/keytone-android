package com.mapdev.keytone.core.data.di

import com.mapdev.keytone.core.data.AppSettingsRepository
import com.mapdev.keytone.core.data.AppearanceRepository
import com.mapdev.keytone.core.data.CommunityRepository
import com.mapdev.keytone.core.data.DefaultAppSettingsRepository
import com.mapdev.keytone.core.data.DefaultAppearanceRepository
import com.mapdev.keytone.core.data.FirebaseCommunityRepository
import com.mapdev.keytone.core.data.FirebaseSharedBuildRepository
import com.mapdev.keytone.core.data.SharedBuildRepository
import dagger.Binds
import dagger.Module
import dagger.hilt.InstallIn
import dagger.hilt.components.SingletonComponent

@Module
@InstallIn(SingletonComponent::class)
interface RepositoryModule {
    @Binds
    fun bindAppSettings(repository: DefaultAppSettingsRepository): AppSettingsRepository

    @Binds
    fun bindAppearance(repository: DefaultAppearanceRepository): AppearanceRepository

    @Binds
    fun bindCommunity(repository: FirebaseCommunityRepository): CommunityRepository

    @Binds
    fun bindSharedBuilds(repository: FirebaseSharedBuildRepository): SharedBuildRepository
}
