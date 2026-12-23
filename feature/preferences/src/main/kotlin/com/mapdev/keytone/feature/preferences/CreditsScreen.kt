package com.mapdev.keytone.feature.preferences

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.ui.components.DetailScaffold
import com.mapdev.keytone.core.ui.components.SectionTitle
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

@Composable
fun CreditsScreen(
    onBack: () -> Unit,
    viewModel: CreditsViewModel = hiltViewModel(),
) {
    val context = LocalContext.current
    val catalog by viewModel.catalog.collectAsStateWithLifecycle()
    val credits = remember(catalog) {
        catalog.banks.values
            .filter { it.credit.isNotBlank() }
            .groupBy({ it.credit }, { it.source })
            .mapValues { (_, sources) -> sources.distinct().filter(String::isNotBlank) }
            .toList()
            .sortedBy { it.first }
    }
    val license by produceState("") {
        value = withContext(Dispatchers.IO) {
            context.assets.open("licenses/kbsim.md").bufferedReader().use { it.readText() }
        }
    }
    DetailScaffold(title = stringResource(R.string.credits), onBack = onBack) { padding ->
        LazyColumn(
            contentPadding = padding,
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 16.dp),
        ) {
            item {
                Text(
                    text = stringResource(R.string.credits_description),
                    style = MaterialTheme.typography.bodyMedium,
                    modifier = Modifier.padding(16.dp),
                )
            }
            items(credits) { (credit, sources) ->
                Column(modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp)) {
                    Text(text = credit, style = MaterialTheme.typography.titleSmall)
                    sources.forEach { source ->
                        Text(
                            text = source,
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                    }
                }
            }
            item { SectionTitle("kbsim · MIT") }
            item {
                Text(
                    text = license,
                    style = MaterialTheme.typography.bodySmall,
                    modifier = Modifier.padding(start = 16.dp, end = 16.dp, bottom = 24.dp),
                )
            }
        }
    }
}
