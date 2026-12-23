package com.mapdev.keytone.feature.welcome

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Keyboard
import androidx.compose.material.icons.rounded.Mic
import androidx.compose.material.icons.rounded.Translate
import androidx.compose.material.icons.rounded.WaterDrop
import androidx.compose.material3.Button
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.model.Board
import com.mapdev.keytone.core.ui.R as UiR
import com.mapdev.keytone.core.ui.components.BoardImage
import com.mapdev.keytone.core.ui.components.BoardPictureMaxWidth
import com.mapdev.keytone.core.ui.components.FeatureRow
import com.mapdev.keytone.core.ui.components.ImeStatus
import com.mapdev.keytone.core.ui.components.SetupSteps
import com.mapdev.keytone.core.ui.components.TryField
import com.mapdev.keytone.core.ui.components.rememberImeStatus
import com.mapdev.keytone.core.ui.theme.unbounded
import dev.sautao.productbase.feature.onboarding.OnboardingViewModel
import kotlinx.coroutines.launch

private const val PageCount = 3

@Composable
fun OnboardingScreen(
    viewModel: WelcomeViewModel = hiltViewModel(),
    onboardingViewModel: OnboardingViewModel = hiltViewModel(),
) {
    val status = rememberImeStatus()
    val settings by viewModel.settings.collectAsStateWithLifecycle()
    val catalog by viewModel.catalog.collectAsStateWithLifecycle()
    val isPlaying by viewModel.isPlaying.collectAsStateWithLifecycle()
    val pager = rememberPagerState { PageCount }
    val scope = rememberCoroutineScope()
    val goTo: (Int) -> Unit = { page -> scope.launch { pager.animateScrollToPage(page) } }

    BackHandler(enabled = pager.currentPage > 0) { goTo(pager.currentPage - 1) }

    Scaffold(
        bottomBar = {
            PageControls(
                page = pager.currentPage,
                isReady = status.isReady,
                onNext = { goTo(pager.currentPage + 1) },
                onSkip = { goTo(PageCount - 1) },
                onFinish = onboardingViewModel::finish,
            )
        },
        containerColor = MaterialTheme.colorScheme.background,
        modifier = Modifier.imePadding(),
    ) { padding ->
        HorizontalPager(
            state = pager,
            contentPadding = padding,
            modifier = Modifier.fillMaxSize(),
        ) { page ->
            when (page) {
                0 -> SoundPage(
                    board = catalog.board(settings.boardId),
                    isPlaying = isPlaying,
                    onTogglePlay = viewModel::togglePlay,
                )
                1 -> FeaturesPage(boardCount = catalog.boards.count { !it.isCustom })
                else -> SetupPage(status)
            }
        }
    }
}

@Composable
private fun SoundPage(
    board: Board,
    isPlaying: Boolean,
    onTogglePlay: () -> Unit,
) {
    Page {
        BoardImage(
            board = board,
            shape = MaterialTheme.shapes.extraLarge,
            modifier = Modifier.widthIn(max = BoardPictureMaxWidth),
        )
        PageTitle(stringResource(R.string.onboarding_title))
        PageText(stringResource(R.string.onboarding_description))
        FilledTonalButton(onClick = onTogglePlay) {
            Text(stringResource(if (isPlaying) UiR.string.stop else UiR.string.listen))
        }
    }
}

@Composable
private fun FeaturesPage(boardCount: Int) {
    Page {
        PageTitle(stringResource(R.string.onboarding_features_title))
        FeatureRow(
            icon = Icons.Rounded.Keyboard,
            title = stringResource(R.string.feature_boards, boardCount),
            description = stringResource(R.string.feature_boards_description),
        )
        FeatureRow(
            icon = Icons.Rounded.Mic,
            title = stringResource(R.string.feature_record),
            description = stringResource(R.string.feature_record_description),
        )
        FeatureRow(
            icon = Icons.Rounded.Translate,
            title = stringResource(R.string.feature_telex),
            description = stringResource(R.string.feature_telex_description),
        )
        FeatureRow(
            icon = Icons.Rounded.WaterDrop,
            title = stringResource(R.string.feature_background),
            description = stringResource(R.string.feature_background_description),
        )
    }
}

@Composable
private fun SetupPage(status: ImeStatus) {
    Page {
        PageTitle(stringResource(R.string.onboarding_setup_title))
        SetupSteps(status = status)
        if (status.isReady) TryField()
        PageText(stringResource(UiR.string.privacy_note))
    }
}

@Composable
private fun Page(content: @Composable ColumnScope.() -> Unit) {
    Box(
        contentAlignment = Alignment.Center,
        modifier = Modifier.fillMaxSize(),
    ) {
        Column(
            verticalArrangement = Arrangement.spacedBy(24.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            modifier = Modifier
                .verticalScroll(rememberScrollState())
                .widthIn(max = 560.dp)
                .padding(24.dp),
            content = content,
        )
    }
}

@Composable
private fun PageTitle(text: String) {
    Text(
        text = text,
        style = MaterialTheme.typography.headlineMedium.copy(fontFamily = unbounded),
        fontWeight = FontWeight.Bold,
        textAlign = TextAlign.Center,
    )
}

@Composable
private fun PageText(text: String) {
    Text(
        text = text,
        style = MaterialTheme.typography.bodyLarge,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        textAlign = TextAlign.Center,
    )
}

@Composable
private fun PageControls(
    page: Int,
    isReady: Boolean,
    onNext: () -> Unit,
    onSkip: () -> Unit,
    onFinish: () -> Unit,
) {
    val isLast = page == PageCount - 1
    Row(
        verticalAlignment = Alignment.CenterVertically,
        modifier = Modifier
            .fillMaxWidth()
            .navigationBarsPadding()
            .padding(horizontal = 24.dp, vertical = 16.dp),
    ) {
        PageDots(page)
        Box(modifier = Modifier.weight(1f))
        if (!isLast) {
            TextButton(onClick = onSkip) { Text(stringResource(R.string.skip)) }
            Button(onClick = onNext) { Text(stringResource(R.string.next)) }
        } else if (isReady) {
            Button(onClick = onFinish) { Text(stringResource(R.string.start)) }
        } else {
            TextButton(onClick = onFinish) { Text(stringResource(R.string.later)) }
        }
    }
}

@Composable
private fun PageDots(page: Int) {
    val label = stringResource(R.string.onboarding_page, page + 1, PageCount)
    val colors = MaterialTheme.colorScheme
    Row(
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        modifier = Modifier.clearAndSetSemantics { contentDescription = label },
    ) {
        repeat(PageCount) { index ->
            Box(
                modifier = Modifier
                    .size(8.dp)
                    .background(
                        color = if (index == page) colors.primary else colors.outlineVariant,
                        shape = CircleShape,
                    ),
            )
        }
    }
}
