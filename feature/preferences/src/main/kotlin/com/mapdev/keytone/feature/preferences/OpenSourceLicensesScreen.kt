package com.mapdev.keytone.feature.preferences

import androidx.annotation.RawRes
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.ArrowBackIosNew
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.IconButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.nestedscroll.nestedScroll
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.mapdev.keytone.core.ui.R as UiR
import com.mapdev.keytone.core.ui.components.AnimatedTextTopAppBar
import com.mapdev.keytone.core.ui.components.appTopBarColors
import com.mikepenz.aboutlibraries.ui.compose.LibraryDefaults
import com.mikepenz.aboutlibraries.ui.compose.android.produceLibraries
import com.mikepenz.aboutlibraries.ui.compose.m3.LibrariesContainer
import com.mikepenz.aboutlibraries.ui.compose.m3.libraryColors
import com.mikepenz.aboutlibraries.ui.compose.util.strippedLicenseContent

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun OpenSourceLicensesScreen(
    @RawRes librariesRes: Int,
    onBack: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val scrollBehavior = TopAppBarDefaults.exitUntilCollapsedScrollBehavior()
    val libraries by produceLibraries(librariesRes)

    Scaffold(
        topBar = {
            AnimatedTextTopAppBar(
                title = stringResource(R.string.open_source_licenses),
                navigationIcon = {
                    IconButton(
                        onClick = onBack,
                        colors = IconButtonDefaults.iconButtonColors().copy(
                            containerColor = MaterialTheme.colorScheme.surfaceContainer,
                        ),
                    ) {
                        Icon(
                            Icons.Rounded.ArrowBackIosNew,
                            contentDescription = stringResource(UiR.string.back),
                        )
                    }
                },
                scrollBehavior = scrollBehavior,
            )
        },
        containerColor = appTopBarColors.containerColor,
        modifier = modifier,
    ) { padding ->
        LibrariesContainer(
            libraries = libraries,
            contentPadding = padding,
            textStyles = LibraryDefaults.libraryTextStyles(
                nameOverflow = TextOverflow.Visible,
                nameMaxLines = 3,
            ),
            licenseDialogBody = { library, dialogModifier ->
                Column(modifier = dialogModifier) {
                    Text(
                        text = library.name,
                        style = MaterialTheme.typography.headlineSmall,
                    )
                    Text(
                        text = library.description.orEmpty(),
                        style = MaterialTheme.typography.bodyMedium,
                    )
                    HorizontalDivider(modifier = Modifier.padding(vertical = 8.dp))
                    Text(
                        text = library.strippedLicenseContent,
                        style = MaterialTheme.typography.bodyMedium,
                    )
                }
            },
            colors = LibraryDefaults.libraryColors(
                libraryBackgroundColor = appTopBarColors.containerColor,
            ),
            modifier = Modifier
                .fillMaxSize()
                .nestedScroll(scrollBehavior.nestedScrollConnection),
        )
    }
}
