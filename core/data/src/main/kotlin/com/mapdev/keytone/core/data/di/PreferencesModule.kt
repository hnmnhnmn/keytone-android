package com.mapdev.keytone.core.data.di

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.preferencesDataStore
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.android.qualifiers.ApplicationContext
import dagger.hilt.components.SingletonComponent
import javax.inject.Qualifier

@Qualifier
@Retention(AnnotationRetention.BINARY)
annotation class KeytonePreferences

private val Context.keytoneDataStore by preferencesDataStore(name = "app_settings")

@Module
@InstallIn(SingletonComponent::class)
object PreferencesModule {
    @Provides
    @KeytonePreferences
    fun provideKeytonePreferences(
        @ApplicationContext context: Context,
    ): DataStore<Preferences> = context.keytoneDataStore
}
