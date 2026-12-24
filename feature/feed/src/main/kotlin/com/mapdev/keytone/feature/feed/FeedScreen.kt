package com.mapdev.keytone.feature.feed

import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.pager.PagerState
import androidx.compose.foundation.pager.VerticalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.ChatBubble
import androidx.compose.material.icons.rounded.Check
import androidx.compose.material.icons.rounded.Favorite
import androidx.compose.material.icons.rounded.GridView
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Stop
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawWithCache
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.core.graphics.toColorInt
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.LifecycleResumeEffect
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mapdev.keytone.core.build3d.BuildPhoto
import com.mapdev.keytone.core.build3d.BuildPhotos
import com.mapdev.keytone.core.build3d.BuildStageView
import com.mapdev.keytone.core.model.Board
import com.mapdev.keytone.core.model.SoundCatalog
import com.mapdev.keytone.core.model.SoundStats
import com.mapdev.keytone.core.ui.R as UiR
import com.mapdev.keytone.core.ui.components.BoardImage
import com.mapdev.keytone.core.ui.components.SwitchDot
import com.mapdev.keytone.core.ui.components.bouncySpring
import com.mapdev.keytone.core.ui.components.brandName
import com.mapdev.keytone.core.ui.components.isShortWindow
import com.mapdev.keytone.core.ui.components.pressScale
import com.mapdev.keytone.core.ui.components.smoothSpring
import kotlin.math.absoluteValue
import kotlinx.coroutines.flow.drop
import kotlinx.coroutines.launch

@Composable
fun FeedScreen(
    contentPadding: PaddingValues,
    onShowGrid: () -> Unit,
    viewModel: FeedViewModel = hiltViewModel(),
) {
    val catalog by viewModel.catalog.collectAsStateWithLifecycle()
    val settings by viewModel.settings.collectAsStateWithLifecycle()
    var isLikedOnly by rememberSaveable { mutableStateOf(false) }
    var reviewsBoardId by rememberSaveable { mutableStateOf<String?>(null) }
    val allItems by viewModel.items.collectAsStateWithLifecycle()
    val items = remember(allItems, isLikedOnly) {
        if (isLikedOnly) allItems.filter { it.id in settings.likedBoards } else allItems
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
    ) {
        if (items.isEmpty()) {
            LaunchedEffect(Unit) { viewModel.stop() }
            Text(
                text = stringResource(R.string.liked_empty),
                style = MaterialTheme.typography.bodyLarge,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                textAlign = TextAlign.Center,
                modifier = Modifier
                    .align(Alignment.Center)
                    .padding(32.dp),
            )
        } else {
            key(isLikedOnly) {
                val pagerState = rememberPagerState(
                    initialPage = items.indexOfFirst { it.isFor(settings.boardId) }.coerceAtLeast(0),
                    pageCount = items::size,
                )
                VerticalPager(
                    state = pagerState,
                    key = { items.getOrNull(it)?.id ?: it },
                    beyondViewportPageCount = 1,
                    modifier = Modifier.fillMaxSize(),
                ) { page ->
                    val item = items[page]
                    FeedPage(
                        item = item,
                        page = page,
                        pagerState = pagerState,
                        catalog = catalog,
                        selectedBankId = settings.bankId.takeIf { item.isFor(settings.boardId) },
                        isLiked = item.id in settings.likedBoards,
                        viewModel = viewModel,
                        isCovered = reviewsBoardId != null,
                        contentPadding = contentPadding,
                        onOpenReviews = { reviewsBoardId = item.id },
                    )
                }
            }
        }
        FeedTopBar(
            isLikedOnly = isLikedOnly,
            onLikedOnlyChange = { isLikedOnly = it },
            onShowGrid = onShowGrid,
            modifier = Modifier
                .align(Alignment.TopEnd)
                .fillMaxWidth(paneFraction()),
        )
    }
    reviewsBoardId?.let { id ->
        ReviewsSheet(
            board = catalog.board(id),
            stats = viewModel.stats.collectAsStateWithLifecycle().value[id],
            viewModel = viewModel,
            onDismiss = { reviewsBoardId = null },
        )
    }
}

@Composable
private fun paneFraction(): Float = if (isShortWindow()) 0.5f else 1f

@Composable
private fun FeedTopBar(
    isLikedOnly: Boolean,
    onLikedOnlyChange: (Boolean) -> Unit,
    onShowGrid: () -> Unit,
    modifier: Modifier = Modifier,
) {
    Box(
        modifier = modifier
            .statusBarsPadding()
            .padding(horizontal = 8.dp),
    ) {
        Row(modifier = Modifier.align(Alignment.Center)) {
            FeedTab(stringResource(R.string.for_you), !isLikedOnly) { onLikedOnlyChange(false) }
            FeedTab(stringResource(R.string.liked), isLikedOnly) { onLikedOnlyChange(true) }
        }
        IconButton(
            onClick = onShowGrid,
            modifier = Modifier.align(Alignment.CenterEnd),
        ) {
            Icon(Icons.Rounded.GridView, stringResource(R.string.show_grid))
        }
    }
}

@Composable
private fun FeedTab(text: String, isSelected: Boolean, onClick: () -> Unit) {
    val colors = MaterialTheme.colorScheme
    val color by animateColorAsState(
        targetValue = if (isSelected) colors.onBackground else colors.outline,
        label = "FeedTab",
    )
    TextButton(onClick = onClick) {
        Text(
            text = text,
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold,
            color = color,
        )
    }
}

@Composable
private fun FeedPage(
    item: FeedItem,
    page: Int,
    pagerState: PagerState,
    catalog: SoundCatalog,
    selectedBankId: String?,
    isLiked: Boolean,
    viewModel: FeedViewModel,
    isCovered: Boolean,
    contentPadding: PaddingValues,
    onOpenReviews: () -> Unit,
) {
    var bankId by rememberSaveable(item.id) {
        mutableStateOf(
            when (item) {
                is FeedItem.Sound -> selectedBankId ?: item.board.banks.first()
                is FeedItem.Build -> item.named.build.switchId
            },
        )
    }
    val play by rememberUpdatedState {
        when (item) {
            is FeedItem.Sound -> viewModel.play(bankId)
            is FeedItem.Build -> viewModel.play(item.named.build)
        }
    }
    var burst by remember { mutableIntStateOf(0) }
    val isShort = isShortWindow()
    val detailsPadding = contentPadding.calculateBottomPadding() + 8.dp
    val isCurrent = pagerState.settledPage == page
    val haptics = LocalHapticFeedback.current
    val onLike by rememberUpdatedState {
        haptics.performHapticFeedback(HapticFeedbackType.LongPress)
        viewModel.toggleLike(item)
    }
    val canLikeByDoubleTap by rememberUpdatedState(!isLiked)
    val onTogglePlay by rememberUpdatedState {
        if (isCurrent && viewModel.isPlaying.value) viewModel.stop() else play()
    }

    if (isCurrent) {
        LifecycleResumeEffect(item.id, bankId) {
            play()
            onPauseOrDispose { viewModel.stop() }
        }
        if (item is FeedItem.Sound) {
            LaunchedEffect(item.id) { viewModel.loadStats(item.board) }
        }
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .pageGlow(catalog.banks[bankId]?.color)
            .pointerInput(item.id) {
                detectTapGestures(
                    onTap = { onTogglePlay() },
                    onDoubleTap = {
                        burst++
                        if (canLikeByDoubleTap) onLike()
                    },
                )
            }
            .graphicsLayer {
                val offset = pagerState.getOffsetDistanceInPages(page).coerceIn(-1f, 1f)
                val scale = 1f - 0.12f * offset.absoluteValue
                scaleX = scale
                scaleY = scale
                alpha = 1f - 0.6f * offset.absoluteValue
            },
    ) {
        FeedPicture(
            item = item,
            isCurrent = isCurrent,
            isCovered = isCovered,
            viewModel = viewModel,
            modifier = Modifier
                .align(if (isShort) Alignment.CenterStart else Alignment.Center)
                .fillMaxWidth(paneFraction())
                .padding(horizontal = 16.dp)
                .padding(bottom = contentPadding.calculateBottomPadding())
                .graphicsLayer {
                    translationY = pagerState.getOffsetDistanceInPages(page) * size.height * 0.4f
                },
        )
        LikeBurst(
            trigger = burst,
            modifier = Modifier.align(Alignment.Center),
        )
        Row(
            verticalAlignment = Alignment.Bottom,
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            modifier = Modifier
                .align(if (isShort) Alignment.BottomEnd else Alignment.BottomCenter)
                .fillMaxWidth(paneFraction())
                .padding(start = 16.dp, end = 8.dp),
        ) {
            val detailsModifier = Modifier
                .weight(1f)
                .padding(bottom = detailsPadding)
            when (item) {
                is FeedItem.Sound -> FeedDetails(
                    board = item.board,
                    catalog = catalog,
                    bankId = bankId,
                    isInUse = bankId == selectedBankId,
                    onSelectBank = { bankId = it },
                    onUse = { viewModel.selectBoard(item.board, bankId) },
                    modifier = detailsModifier,
                )
                is FeedItem.Build -> BuildDetails(
                    item = item,
                    catalog = catalog,
                    isInUse = selectedBankId != null,
                    onUse = { viewModel.useBuild(item) },
                    modifier = detailsModifier,
                )
            }
            FeedActions(
                item = item,
                isLiked = isLiked,
                isCurrent = isCurrent,
                viewModel = viewModel,
                onLike = { onLike() },
                onOpenReviews = onOpenReviews,
                onTogglePlay = { onTogglePlay() },
                modifier = if (isShort) {
                    Modifier.navigationBarsPadding()
                } else {
                    Modifier.padding(bottom = detailsPadding)
                },
            )
        }
    }
}

private fun Modifier.pageGlow(color: String?): Modifier = drawWithCache {
    val glow = color?.let { Color(it.toColorInt()) } ?: Color.Transparent
    val brush = Brush.radialGradient(
        colors = listOf(glow.copy(alpha = 0.28f), glow.copy(alpha = 0f)),
        center = Offset(size.width / 2, size.height * 0.42f),
        radius = size.height * 0.5f,
    )
    onDrawBehind { drawRect(brush) }
}

@Composable
private fun FeedPicture(
    item: FeedItem,
    isCurrent: Boolean,
    isCovered: Boolean,
    viewModel: FeedViewModel,
    modifier: Modifier = Modifier,
) {
    val shape = MaterialTheme.shapes.extraLarge
    val bump = remember { Animatable(1f) }
    if (isCurrent) {
        LaunchedEffect(Unit) {
            viewModel.presses.drop(1).collect {
                launch {
                    bump.snapTo(0.985f)
                    bump.animateTo(1f, bouncySpring())
                }
            }
        }
    }
    val picture = @Composable {
        val bumped = Modifier.graphicsLayer {
            scaleX = bump.value
            scaleY = bump.value
        }
        when (item) {
            is FeedItem.Sound -> BoardImage(item.board, bumped, shape)
            is FeedItem.Build -> BuildPhoto(viewModel.photos, item.named.build, bumped)
        }
    }
    Box(modifier = modifier) {
        when (item) {
            is FeedItem.Sound -> if (isCurrent && !isCovered) {
                BoardStageView(
                    stage = viewModel.stage,
                    board = item.board,
                    shape = shape,
                    placeholder = picture,
                )
            } else {
                picture()
            }
            is FeedItem.Build -> Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .aspectRatio(BuildPhotos.AspectRatio)
                    .clip(shape)
                    .background(MaterialTheme.colorScheme.surfaceContainer),
                propagateMinConstraints = true,
            ) {
                if (isCurrent) {
                    BuildStageView(
                        stage = viewModel.buildStage,
                        build = item.named.build,
                        isApart = false,
                        canTouch = false,
                        placeholder = picture,
                    )
                } else {
                    picture()
                }
            }
        }
    }
}

@Composable
private fun LikeBurst(trigger: Int, modifier: Modifier = Modifier) {
    if (trigger == 0) return
    val scale = remember { Animatable(0f) }
    val fade = remember { Animatable(0f) }
    LaunchedEffect(trigger) {
        fade.snapTo(1f)
        scale.snapTo(0.3f)
        launch { scale.animateTo(1f, bouncySpring()) }
        fade.animateTo(0f, tween(durationMillis = 350, delayMillis = 450))
    }
    Icon(
        imageVector = Icons.Rounded.Favorite,
        contentDescription = null,
        tint = MaterialTheme.colorScheme.error,
        modifier = modifier
            .size(128.dp)
            .graphicsLayer {
                scaleX = scale.value
                scaleY = scale.value
                alpha = fade.value
            },
    )
}

@Composable
private fun FeedDetails(
    board: Board,
    catalog: SoundCatalog,
    bankId: String,
    isInUse: Boolean,
    onSelectBank: (String) -> Unit,
    onUse: () -> Unit,
    modifier: Modifier = Modifier,
) {
    Column(modifier = modifier, verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Column {
            Text(
                text = brandName(board),
                style = MaterialTheme.typography.labelLarge,
                color = MaterialTheme.colorScheme.primary,
            )
            Text(text = board.name, style = MaterialTheme.typography.headlineSmall)
            if (!board.isCustom) {
                Text(
                    text = "${board.color} · ${board.size}",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
            }
        }
        if (board.banks.size > 1) {
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                items(board.banks, key = { it }) { id ->
                    val bank = catalog.banks.getValue(id)
                    FilterChip(
                        selected = id == bankId,
                        onClick = { onSelectBank(id) },
                        label = { Text(bank.name) },
                        leadingIcon = { SwitchDot(bank) },
                    )
                }
            }
        }
        UseButton(isInUse, onUse)
    }
}

@Composable
private fun BuildDetails(
    item: FeedItem.Build,
    catalog: SoundCatalog,
    isInUse: Boolean,
    onUse: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val build = item.named.build
    Column(modifier = modifier, verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Column {
            Text(
                text = item.price ?: stringResource(UiR.string.my_sounds),
                style = MaterialTheme.typography.labelLarge,
                color = MaterialTheme.colorScheme.primary,
            )
            Text(text = item.named.name, style = MaterialTheme.typography.headlineSmall)
            Text(
                text = listOfNotNull(build.layout.label, catalog.banks[build.switchId]?.name)
                    .joinToString(" · "),
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
        }
        UseButton(isInUse, onUse)
    }
}

@Composable
private fun UseButton(isInUse: Boolean, onUse: () -> Unit) {
    val interactionSource = remember { MutableInteractionSource() }
    Button(
        onClick = onUse,
        enabled = !isInUse,
        interactionSource = interactionSource,
        modifier = Modifier.pressScale(interactionSource),
    ) {
        AnimatedContent(targetState = isInUse, label = "UseSound") { inUse ->
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                if (inUse) Icon(Icons.Rounded.Check, contentDescription = null)
                Text(stringResource(if (inUse) R.string.in_use else R.string.use_sound))
            }
        }
    }
}

@Composable
private fun FeedActions(
    item: FeedItem,
    isLiked: Boolean,
    isCurrent: Boolean,
    viewModel: FeedViewModel,
    onLike: () -> Unit,
    onOpenReviews: () -> Unit,
    onTogglePlay: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val allStats by viewModel.stats.collectAsStateWithLifecycle()
    val isPlaying by viewModel.isPlaying.collectAsStateWithLifecycle()
    val stats: SoundStats? = allStats[item.id]
    val colors = MaterialTheme.colorScheme
    val heartColor by animateColorAsState(
        targetValue = if (isLiked) colors.error else colors.onSurface,
        label = "HeartColor",
    )
    val heartScale = remember { Animatable(1f) }
    val scope = rememberCoroutineScope()
    Column(
        modifier = modifier,
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        FeedAction(
            icon = Icons.Rounded.Favorite,
            label = stringResource(if (isLiked) R.string.unlike else R.string.like),
            count = stats?.likes,
            tint = heartColor,
            iconScale = { heartScale.value },
            onClick = {
                scope.launch {
                    heartScale.snapTo(0.6f)
                    heartScale.animateTo(1f, bouncySpring())
                }
                onLike()
            },
        )
        val canReview = item is FeedItem.Sound && !item.board.isCustom
        if (viewModel.isCommunityAvailable && canReview) {
            FeedAction(
                icon = Icons.Rounded.ChatBubble,
                label = stringResource(R.string.reviews),
                count = stats?.reviews,
                onClick = onOpenReviews,
            )
        }
        val isPagePlaying = isCurrent && isPlaying
        FeedAction(
            icon = if (isPagePlaying) Icons.Rounded.Stop else Icons.Rounded.PlayArrow,
            label = stringResource(if (isPagePlaying) UiR.string.stop else UiR.string.listen),
            count = null,
            onClick = onTogglePlay,
        )
    }
}

@Composable
private fun FeedAction(
    icon: ImageVector,
    label: String,
    count: Long?,
    onClick: () -> Unit,
    tint: Color = MaterialTheme.colorScheme.onSurface,
    iconScale: () -> Float = { 1f },
) {
    val interactionSource = remember { MutableInteractionSource() }
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier
            .pressScale(interactionSource)
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                role = Role.Button,
                onClick = onClick,
            )
            .padding(8.dp),
    ) {
        Icon(
            imageVector = icon,
            contentDescription = label,
            tint = tint,
            modifier = Modifier
                .size(36.dp)
                .graphicsLayer {
                    scaleX = iconScale()
                    scaleY = iconScale()
                },
        )
        if (count != null) {
            AnimatedContent(
                targetState = count,
                transitionSpec = {
                    val direction = if (targetState > initialState) 1 else -1
                    (slideInVertically(smoothSpring()) { it * direction } + fadeIn()) togetherWith
                        (slideOutVertically(smoothSpring()) { -it * direction } + fadeOut())
                },
                label = "FeedCount",
            ) {
                Text(text = it.toString(), style = MaterialTheme.typography.labelMedium)
            }
        }
    }
}
