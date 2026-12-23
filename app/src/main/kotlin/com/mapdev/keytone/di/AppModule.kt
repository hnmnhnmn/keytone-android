package com.mapdev.keytone.di

import com.mapdev.keytone.BuildConfig
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.components.SingletonComponent
import dev.sautao.productbase.core.common.log.AndroidLogger
import dev.sautao.productbase.core.common.log.Logger
import dev.sautao.productbase.core.common.log.NoOpLogger
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
object AppModule {
    @Provides
    @Singleton
    fun provideLogger(): Logger = if (BuildConfig.DEBUG) AndroidLogger() else NoOpLogger()
}
