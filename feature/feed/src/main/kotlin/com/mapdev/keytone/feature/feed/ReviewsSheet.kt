package com.mapdev.keytone.feature.feed

import android.text.format.DateUtils
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.isImeVisible
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.Send
import androidx.compose.material.icons.rounded.Delete
import androidx.compose.material.icons.rounded.Flag
import androidx.compose.material.icons.rounded.Star
import androidx.compose.material3.BottomSheetDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilledIconButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.model.Board
import com.mapdev.keytone.core.model.SoundReview
import com.mapdev.keytone.core.model.SoundStats
import com.mapdev.keytone.core.ui.R as UiR
import com.mapdev.keytone.core.ui.components.BoardImage
import com.mapdev.keytone.core.ui.components.bouncySpring
import com.mapdev.keytone.core.ui.components.isShortWindow
import java.util.Locale

private const val SheetPictureRatio = 2.6f

@OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)
@Composable
fun ReviewsSheet(
    board: Board,
    stats: SoundStats?,
    viewModel: FeedViewModel,
    onDismiss: () -> Unit,
) {
    val state by viewModel.reviews.collectAsStateWithLifecycle()
    DisposableEffect(board.id) {
        viewModel.openReviews(board.id)
        onDispose(viewModel::closeReviews)
    }
    val isShort = isShortWindow()
    val about = @Composable {
        if (!isShort || !WindowInsets.isImeVisible) ReviewsHeader(board, stats)
        BoardStageView(
            stage = viewModel.stage,
            board = board,
            shape = MaterialTheme.shapes.large,
            modifier = Modifier.padding(horizontal = 24.dp, vertical = 8.dp),
        ) {
            BoardImage(board, aspectRatio = SheetPictureRatio)
        }
    }
    val discussion: @Composable ColumnScope.() -> Unit = {
        ReviewList(
            state = state,
            onRetry = { viewModel.openReviews(board.id) },
            onDelete = { viewModel.deleteReview(board.id) },
            onReport = { viewModel.reportReview(board.id, it) },
            modifier = Modifier.weight(1f),
        )
        ReviewComposer(
            state = state,
            onType = viewModel::showTyping,
            onSend = { stars, text, onSent ->
                viewModel.sendReview(board.id, stars, text, onSent)
            },
        )
    }
    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true),
        containerColor = MaterialTheme.colorScheme.surfaceContainerLow,
        dragHandle = if (isShort) null else { { BottomSheetDefaults.DragHandle() } },
    ) {
        val sheetModifier = Modifier
            .fillMaxHeight(0.9f)
            .imePadding()
        if (isShort) {
            Row(modifier = sheetModifier.padding(top = 4.dp)) {
                Column(
                    modifier = Modifier
                        .weight(1f)
                        .verticalScroll(rememberScrollState()),
                ) {
                    about()
                }
                Column(modifier = Modifier.weight(1f), content = discussion)
            }
        } else {
            Column(modifier = sheetModifier) {
                about()
                discussion()
            }
        }
    }
}

@Composable
private fun ReviewsHeader(board: Board, stats: SoundStats?) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 24.dp),
    ) {
        Column(modifier = Modifier.weight(1f)) {
            Text(stringResource(R.string.reviews), style = MaterialTheme.typography.titleLarge)
            Text(
                text = "${board.brand} ${board.name}",
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
        }
        stats?.rating?.let { rating ->
            Icon(
                imageVector = Icons.Rounded.Star,
                contentDescription = null,
                tint = MaterialTheme.colorScheme.primary,
            )
            Text(
                text = String.format(Locale.getDefault(), "%.1f", rating),
                style = MaterialTheme.typography.titleLarge,
                modifier = Modifier.padding(start = 4.dp),
            )
        }
    }
}

@Composable
private fun ReviewList(
    state: ReviewsState,
    onRetry: () -> Unit,
    onDelete: () -> Unit,
    onReport: (SoundReview) -> Unit,
    modifier: Modifier = Modifier,
) {
    Box(modifier = modifier.fillMaxWidth(), contentAlignment = Alignment.Center) {
        when {
            state.isLoading -> CircularProgressIndicator()
            state.hasFailed -> Column(horizontalAlignment = Alignment.CenterHorizontally) {
                ReviewMessage(stringResource(R.string.reviews_unavailable))
                TextButton(onClick = onRetry) { Text(stringResource(R.string.try_again)) }
            }
            state.reviews.isEmpty() -> ReviewMessage(stringResource(R.string.reviews_empty))
            else -> LazyColumn(
                contentPadding = PaddingValues(horizontal = 24.dp, vertical = 16.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp),
                modifier = Modifier.matchParentSize(),
            ) {
                items(state.reviews, key = SoundReview::authorId) { review ->
                    ReviewRow(
                        review = review,
                        onDelete = onDelete,
                        onReport = { onReport(review) },
                        modifier = Modifier.animateItem(),
                    )
                }
            }
        }
    }
}

@Composable
private fun ReviewMessage(text: String) {
    Text(
        text = text,
        style = MaterialTheme.typography.bodyLarge,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        textAlign = TextAlign.Center,
        modifier = Modifier.padding(horizontal = 32.dp),
    )
}

@Composable
private fun ReviewRow(
    review: SoundReview,
    onDelete: () -> Unit,
    onReport: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val colors = MaterialTheme.colorScheme
    Row(modifier = modifier.fillMaxWidth()) {
        Column(
            verticalArrangement = Arrangement.spacedBy(4.dp),
            modifier = Modifier.weight(1f),
        ) {
            Text(
                text = if (review.isMine) {
                    stringResource(R.string.review_yours)
                } else {
                    stringResource(R.string.review_anonymous, review.authorNumber)
                } + " · " + DateUtils.getRelativeTimeSpanString(review.createdAt),
                style = MaterialTheme.typography.labelLarge,
                color = colors.onSurfaceVariant,
            )
            val rating = stringResource(R.string.review_stars, review.stars)
            Row(modifier = Modifier.semantics { contentDescription = rating }) {
                repeat(SoundReview.MaxStars) {
                    Icon(
                        imageVector = Icons.Rounded.Star,
                        contentDescription = null,
                        tint = if (it < review.stars) colors.primary else colors.outlineVariant,
                        modifier = Modifier.size(18.dp),
                    )
                }
            }
            if (review.text.isNotEmpty()) {
                Text(text = review.text, style = MaterialTheme.typography.bodyLarge)
            }
        }
        IconButton(onClick = if (review.isMine) onDelete else onReport) {
            Icon(
                imageVector = if (review.isMine) Icons.Rounded.Delete else Icons.Rounded.Flag,
                contentDescription = stringResource(
                    if (review.isMine) UiR.string.delete else R.string.review_report,
                ),
                tint = colors.onSurfaceVariant,
            )
        }
    }
}

@Composable
private fun ReviewComposer(
    state: ReviewsState,
    onType: (String, String) -> Unit,
    onSend: (Int, String, () -> Unit) -> Unit,
) {
    var stars by rememberSaveable { mutableIntStateOf(0) }
    var text by rememberSaveable { mutableStateOf("") }
    val focusManager = LocalFocusManager.current
    val mine = state.mine
    LaunchedEffect(mine) {
        if (mine != null && stars == 0) {
            stars = mine.stars
            text = mine.text
        }
    }
    Column(modifier = Modifier.padding(start = 16.dp, end = 16.dp, bottom = 12.dp)) {
        Row {
            repeat(SoundReview.MaxStars) { index ->
                StarButton(isFilled = index < stars, value = index + 1) { stars = index + 1 }
            }
        }
        state.message?.let {
            Text(
                text = stringResource(it),
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.error,
                modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
            )
        }
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            OutlinedTextField(
                value = text,
                onValueChange = {
                    val typed = it.take(SoundReview.MaxLength)
                    onType(text, typed)
                    text = typed
                },
                placeholder = { Text(stringResource(R.string.review_hint)) },
                shape = MaterialTheme.shapes.extraLarge,
                maxLines = 4,
                modifier = Modifier.weight(1f),
            )
            FilledIconButton(
                enabled = stars > 0 && !state.isSending,
                onClick = { onSend(stars, text) { focusManager.clearFocus() } },
            ) {
                Icon(
                    imageVector = Icons.AutoMirrored.Rounded.Send,
                    contentDescription = stringResource(R.string.review_send),
                )
            }
        }
    }
}

@Composable
private fun StarButton(isFilled: Boolean, value: Int, onClick: () -> Unit) {
    val colors = MaterialTheme.colorScheme
    val tint by animateColorAsState(
        targetValue = if (isFilled) colors.primary else colors.outlineVariant,
        label = "StarColor",
    )
    val scale by animateFloatAsState(
        targetValue = if (isFilled) 1f else 0.85f,
        animationSpec = bouncySpring(),
        label = "StarScale",
    )
    IconButton(onClick = onClick) {
        Icon(
            imageVector = Icons.Rounded.Star,
            contentDescription = stringResource(R.string.review_stars, value),
            tint = tint,
            modifier = Modifier
                .size(32.dp)
                .graphicsLayer {
                    scaleX = scale
                    scaleY = scale
                },
        )
    }
}
