// Shared VisionAI Layout Engine, Frame Effects & Paper Backgrounds
// Used by both the live React canvas and the high-DPI PNG exporter so
// preview and download stay visually faithful.

// ======================================
// FRAME STYLES
// ======================================

export const FRAME_STYLES = [
  { id: 'normal', name: 'Clean', description: 'Edge-to-edge photo' },
  { id: 'polaroid', name: 'Polaroid', description: 'Instant photo border' },
  { id: 'newspaper', name: 'Newspaper', description: 'Vintage clipping' },
  { id: 'torn', name: 'Torn Paper', description: 'Ripped edges' },
  { id: 'magazine', name: 'Cutout', description: 'Editorial border' },
  { id: 'rounded', name: 'Rounded', description: 'Soft corners' },
  { id: 'vintage', name: 'Vintage', description: 'Warm faded print' },
  { id: 'tape', name: 'Washi Tape', description: 'Taped corners' },
  { id: 'film', name: 'Film Frame', description: 'Analog 35mm strip' },
  { id: 'circle', name: 'Circle', description: 'Circular crop' },
  { id: 'oval', name: 'Oval', description: 'Cameo oval' },
  { id: 'arch', name: 'Arch', description: 'Window arch' },
  { id: 'blob', name: 'Organic', description: 'Soft blob shape' },
]

// Polygon coordinates (0..100%) for torn paper effect (shared between CSS & Canvas)
export const TORN_POLYGON_POINTS = [
  [2, 1], [9, 3], [16, 0.5], [24, 2.5], [32, 0.8], [41, 3], [49, 1],
  [57, 2.5], [66, 0.5], [74, 2.8], [83, 1], [91, 2.8], [98.5, 1.5],
  [99.5, 11], [97.8, 20], [99.8, 30], [98, 40], [99.6, 51], [97.9, 62],
  [99.7, 73], [98, 84], [99.2, 95],
  [94, 99], [86, 97.2], [78, 99.5], [69, 97.5], [60, 99.6], [51, 97.8],
  [42, 99.5], [33, 97.6], [24, 99.4], [15, 97.5], [7, 99.2], [1.2, 97],
  [2.5, 86], [0.4, 75], [2.2, 64], [0.5, 53], [2.3, 42], [0.4, 31],
  [2.2, 20], [0.6, 9],
]

export const TORN_CLIP_PATH = `polygon(${TORN_POLYGON_POINTS.map(
  ([px, py]) => `${px}% ${py}%`
).join(', ')})`

// ======================================
// DEFAULT SETTINGS
// ======================================

export const DEFAULT_EDITORIAL_SETTINGS = {
  arrangement: 'masonry', // 'masonry' | 'symmetric' | 'asymmetric'
  columns: 'auto', // 'auto' | 2 | 3 | 4
  proportions: 'mixed', // 'mixed' | 'square' | 'portrait' | 'landscape'
  sizePreset: 'balanced', // 'balanced' | 'hero' | 'compact'
  spacing: 0, // 0..24 px
  margin: 0, // 0..32 px
  borderStyle: 'normal', // default border style for editorial tiles
}

export const DEFAULT_SCRAPBOOK_SETTINGS = {
  theme: 'classic', // 'classic' | 'vintage' | 'pinterest' | 'torn' | 'polaroid' | 'newspaper' | 'minimal'
  paper: 'cream', // 'cream' | 'linen' | 'blush' | 'kraft' | 'grid' | 'lined' | 'dots' | 'newsprint'
  frameStyle: 'theme', // 'theme' or any FRAME_STYLES id
  rotation: 4, // 0..10 degrees intensity
  overlap: 8, // 0..20 percentage
  decorations: true,
}

export const SCRAPBOOK_THEMES = [
  {
    id: 'classic',
    name: 'Classic Scrapbook',
    description: 'Layered prints & subtle tape',
    defaultPaper: 'cream',
    defaultFrame: 'polaroid',
    defaultRotation: 4,
    defaultOverlap: 8,
  },
  {
    id: 'vintage',
    name: 'Vintage Journal',
    description: 'Warm faded sepia memories',
    defaultPaper: 'linen',
    defaultFrame: 'vintage',
    defaultRotation: 5,
    defaultOverlap: 10,
  },
  {
    id: 'pinterest',
    name: 'Pinterest Collage',
    description: 'Dense edge-to-edge moodboard',
    defaultPaper: 'cream',
    defaultFrame: 'normal',
    defaultRotation: 0,
    defaultOverlap: 0,
  },
  {
    id: 'torn',
    name: 'Torn-Paper Collage',
    description: 'Ripped handmade edges',
    defaultPaper: 'kraft',
    defaultFrame: 'torn',
    defaultRotation: 4,
    defaultOverlap: 10,
  },
  {
    id: 'polaroid',
    name: 'Polaroid Photo Wall',
    description: 'Instant snaps pinned neatly',
    defaultPaper: 'dots',
    defaultFrame: 'polaroid',
    defaultRotation: 3,
    defaultOverlap: 4,
  },
  {
    id: 'newspaper',
    name: 'Newspaper & Mag',
    description: 'Editorial clippings & print',
    defaultPaper: 'newsprint',
    defaultFrame: 'newspaper',
    defaultRotation: 2,
    defaultOverlap: 6,
  },
  {
    id: 'minimal',
    name: 'Minimal Aesthetic',
    description: 'Calm, airy curated layout',
    defaultPaper: 'cream',
    defaultFrame: 'rounded',
    defaultRotation: 0,
    defaultOverlap: 0,
  },
]

export const PAPER_BACKGROUNDS = [
  { id: 'cream', name: 'Warm Cream', color: '#FAF4EC' },
  { id: 'blush', name: 'Soft Blush', color: '#F7E7EA' },
  { id: 'linen', name: 'Aged Linen', color: '#EFE5D6' },
  { id: 'kraft', name: 'Kraft Paper', color: '#DFCCB4' },
  { id: 'newsprint', name: 'Newsprint', color: '#ECE7DC' },
  { id: 'dots', name: 'Dot Journal', color: '#FCF7F1' },
  { id: 'grid', name: 'Graph Grid', color: '#FAF5EE' },
  { id: 'lined', name: 'Lined Page', color: '#FFFBF5' },
]

// ======================================
// RHYTHM / ASPECT HELPERS
// ======================================

const MASONRY_RHYTHM = [
  0.86, 1.24, 0.96, 1.32,
  0.9, 1.16, 1.04, 1.38,
  0.82, 1.28, 0.94, 1.18,
]

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

function deterministicUnit(index, seed = 1) {
  const x = Math.sin((index + 1) * 12.9898 + seed * 78.233) * 43758.5453
  return x - Math.floor(x)
}

function chooseAutoColumns(count, canvasWidth, canvasHeight, targetTileAspect = 0.88) {
  if (count <= 1) return 1
  const canvasAspect = canvasWidth / canvasHeight
  const maxCols = Math.min(
    count,
    canvasAspect >= 1
      ? count >= 36 ? 12 : 9
      : count >= 36 ? 8 : 6
  )
  const minCols = count >= 2 ? 2 : 1
  const idealCols = Math.sqrt((count * canvasAspect) / targetTileAspect)

  const candidates = Array.from(
    new Set([
      clamp(Math.floor(idealCols), minCols, maxCols),
      clamp(Math.ceil(idealCols), minCols, maxCols),
    ])
  )

  let bestCols = candidates[0]
  let bestScore = Infinity

  for (const c of candidates) {
    const avgRows = count / c
    const avgTileAspect = (canvasWidth / c) / (canvasHeight / avgRows)
    const score = Math.abs(Math.log(avgTileAspect / targetTileAspect))

    if (score < bestScore) {
      bestScore = score
      bestCols = c
    }
  }

  return bestCols
}

function getHeightRatioForItem(item, index, proportions, staggered) {
  const naturalW = item.naturalWidth || item.width || 4
  const naturalH = item.naturalHeight || item.height || 3
  const rawRatio = naturalW > 0 && naturalH > 0 ? naturalH / naturalW : 1

  if (proportions === 'square') {
    return staggered ? 1 * (0.94 + (index % 2) * 0.12) : 1
  }

  if (proportions === 'portrait') {
    return staggered ? 1.28 * (0.92 + (index % 3) * 0.08) : 1.32
  }

  if (proportions === 'landscape') {
    return staggered ? 0.72 * (0.92 + (index % 3) * 0.08) : 0.72
  }

  // 'mixed'
  let ratio = clamp(rawRatio, 0.72, 1.48)
  if (staggered) {
    ratio = clamp(ratio * MASONRY_RHYTHM[index % MASONRY_RHYTHM.length], 0.68, 1.54)
  }
  return ratio
}

// ======================================
// 1. EDITORIAL GRID LAYOUT ENGINE
// ======================================

export function computeEditorialLayout(items, canvasWidth, canvasHeight, settings = {}) {
  const cfg = { ...DEFAULT_EDITORIAL_SETTINGS, ...settings }
  const count = items.length

  if (!count || canvasWidth <= 0 || canvasHeight <= 0) return []

  const margin = (cfg.margin || 0) * (canvasWidth / 900)
  const gap = (cfg.spacing || 0) * (canvasWidth / 900)
  const innerX = margin
  const innerY = margin
  const innerW = Math.max(40, canvasWidth - margin * 2)
  const innerH = Math.max(40, canvasHeight - margin * 2)

  const resolveFrame = item =>
    item.frameStyle && item.frameStyle !== 'auto'
      ? item.frameStyle
      : cfg.borderStyle || 'normal'

  if (count === 1) {
    return [
      {
        item: items[0],
        index: 0,
        x: innerX,
        y: innerY,
        width: innerW,
        height: innerH,
        rotation: 0,
        zIndex: 1,
        effectiveFrame: resolveFrame(items[0]),
      },
    ]
  }

  // Asymmetric magazine / Hero layout
  if (
    (cfg.arrangement === 'asymmetric' || cfg.sizePreset === 'hero') &&
    count >= 3
  ) {
    const isLandscape = innerW >= innerH
    const heroItem = items[0]
    const rest = items.slice(1)

    let heroRect
    let subRect

    if (isLandscape) {
      const heroW = innerW * (count >= 8 ? 0.42 : 0.48)
      heroRect = { x: innerX, y: innerY, width: heroW - gap / 2, height: innerH }
      subRect = {
        x: innerX + heroW + gap / 2,
        y: innerY,
        width: innerW - heroW - gap / 2,
        height: innerH,
      }
    } else {
      const heroH = innerH * (count >= 8 ? 0.34 : 0.4)
      heroRect = { x: innerX, y: innerY, width: innerW, height: heroH - gap / 2 }
      subRect = {
        x: innerX,
        y: innerY + heroH + gap / 2,
        width: innerW,
        height: innerH - heroH - gap / 2,
      }
    }

    const subTiles = packMasonryColumns(rest, subRect.width, subRect.height, gap, {
      columns:
        cfg.columns === 'auto'
          ? chooseAutoColumns(rest.length, subRect.width, subRect.height, 0.9)
          : Math.max(1, Math.min(Number(cfg.columns), rest.length)),
      proportions: cfg.proportions,
      staggered: cfg.arrangement !== 'symmetric',
      indexOffset: 1,
      resolveFrame,
      offsetX: subRect.x,
      offsetY: subRect.y,
    })

    return [
      {
        item: heroItem,
        index: 0,
        ...heroRect,
        rotation: 0,
        zIndex: 1,
        isHero: true,
        effectiveFrame: resolveFrame(heroItem),
      },
      ...subTiles,
    ]
  }

  // Symmetric balanced rows
  if (cfg.arrangement === 'symmetric') {
    const requestedCols =
      cfg.columns === 'auto'
        ? chooseAutoColumns(
            count,
            innerW,
            innerH,
            cfg.proportions === 'portrait'
              ? 0.76
              : cfg.proportions === 'landscape'
                ? 1.32
                : 0.95
          )
        : Math.max(1, Math.min(Number(cfg.columns), count))

    const cols =
      cfg.sizePreset === 'compact' && cfg.columns === 'auto'
        ? Math.min(count, requestedCols + 1)
        : requestedCols

    const rows = Math.ceil(count / cols)
    const rowH = (innerH - gap * (rows - 1)) / rows
    const tiles = []

    for (let r = 0; r < rows; r++) {
      const start = r * cols
      const rowItems = items.slice(start, start + cols)
      const colsInRow = rowItems.length
      // Stretch last row items to fill full width so there are ZERO empty holes
      const cellW = (innerW - gap * (colsInRow - 1)) / colsInRow

      rowItems.forEach((item, c) => {
        const index = start + c
        tiles.push({
          item,
          index,
          x: innerX + c * (cellW + gap),
          y: innerY + r * (rowH + gap),
          width: c === colsInRow - 1 ? innerX + innerW - (innerX + c * (cellW + gap)) : cellW,
          height: r === rows - 1 ? innerY + innerH - (innerY + r * (rowH + gap)) : rowH,
          rotation: 0,
          zIndex: 1,
          effectiveFrame: resolveFrame(item),
        })
      })
    }

    return tiles
  }

  // Default: Dense Pinterest-style Masonry packed flush top-to-bottom
  let cols =
    cfg.columns === 'auto'
      ? chooseAutoColumns(
          count,
          innerW,
          innerH,
          cfg.proportions === 'portrait'
            ? 0.76
            : cfg.proportions === 'landscape'
              ? 1.28
              : 0.88
        )
      : Math.max(1, Math.min(Number(cfg.columns), count))

  if (cfg.sizePreset === 'compact' && cfg.columns === 'auto') {
    cols = Math.min(count, cols + 1)
  }

  return packMasonryColumns(items, innerW, innerH, gap, {
    columns: cols,
    proportions: cfg.proportions,
    staggered: true,
    indexOffset: 0,
    resolveFrame,
    offsetX: innerX,
    offsetY: innerY,
  })
}

function packMasonryColumns(
  items,
  areaW,
  areaH,
  gap,
  { columns, proportions, staggered, indexOffset = 0, resolveFrame, offsetX = 0, offsetY = 0 }
) {
  const count = items.length
  if (!count) return []

  const cols = Math.max(1, Math.min(columns, count))
  const colWidth = (areaW - gap * (cols - 1)) / cols
  const colHeights = new Array(cols).fill(0)
  const buckets = Array.from({ length: cols }, () => [])

  items.forEach((item, localIndex) => {
    let targetCol = 0
    for (let c = 1; c < cols; c++) {
      if (colHeights[c] < colHeights[targetCol]) {
        targetCol = c
      }
    }

    const ratio = getHeightRatioForItem(item, localIndex + indexOffset, proportions, staggered)
    const rawHeight = colWidth * ratio

    buckets[targetCol].push({
      item,
      index: localIndex + indexOffset,
      rawHeight,
    })

    colHeights[targetCol] += rawHeight
  })

  const tiles = []

  buckets.forEach((bucket, colIdx) => {
    if (!bucket.length) return

    const totalRaw = bucket.reduce((sum, entry) => sum + entry.rawHeight, 0)
    const availableH = areaH - gap * (bucket.length - 1)
    const scale = totalRaw > 0 ? availableH / totalRaw : 1
    const x = offsetX + colIdx * (colWidth + gap)
    let y = offsetY

    bucket.forEach((entry, rowIdx) => {
      const isLast = rowIdx === bucket.length - 1
      const height = isLast ? Math.max(0, offsetY + areaH - y) : entry.rawHeight * scale

      tiles.push({
        item: entry.item,
        index: entry.index,
        x,
        y,
        width: colWidth,
        height,
        rotation: 0,
        zIndex: 1,
        effectiveFrame: resolveFrame(entry.item),
      })

      y += height + gap
    })
  })

  return tiles.sort((a, b) => a.index - b.index)
}

// ======================================
// 2. SCRAPBOOK LAYOUT ENGINE
// ======================================

export function computeScrapbookLayout(items, canvasWidth, canvasHeight, settings = {}) {
  const cfg = { ...DEFAULT_SCRAPBOOK_SETTINGS, ...settings }
  const count = items.length

  if (!count || canvasWidth <= 0 || canvasHeight <= 0) return []

  const theme = cfg.theme || 'classic'
  const themeMeta =
    SCRAPBOOK_THEMES.find(item => item.id === theme) || SCRAPBOOK_THEMES[0]

  const resolveFrame = (item, idx) => {
    if (item.frameStyle && item.frameStyle !== 'auto') {
      return item.frameStyle
    }
    if (cfg.frameStyle && cfg.frameStyle !== 'theme') {
      return cfg.frameStyle
    }
    // Mixed handmade touches per theme
    if (theme === 'classic') {
      const cycle = ['polaroid', 'tape', 'normal', 'torn', 'rounded']
      return cycle[idx % cycle.length]
    }
    if (theme === 'vintage') {
      const cycle = ['vintage', 'polaroid', 'tape', 'newspaper', 'oval']
      return cycle[idx % cycle.length]
    }
    if (theme === 'newspaper') {
      const cycle = ['newspaper', 'magazine', 'torn', 'vintage']
      return cycle[idx % cycle.length]
    }
    return themeMeta.defaultFrame
  }

  // Pinterest dense moodboard mode
  if (theme === 'pinterest') {
    const gap = Math.max(0, (cfg.overlap === 0 ? 0 : 0))
    return packMasonryColumns(items, canvasWidth, canvasHeight, gap, {
      columns: chooseAutoColumns(count, canvasWidth, canvasHeight, 0.88),
      proportions: 'mixed',
      staggered: true,
      resolveFrame: (item) => resolveFrame(item, items.indexOf(item)),
      offsetX: 0,
      offsetY: 0,
    }).map((tile, idx) => ({
      ...tile,
      rotation:
        cfg.rotation > 0
          ? (deterministicUnit(idx, 3) - 0.5) * 2 * (cfg.rotation * 0.45)
          : 0,
      effectiveFrame: resolveFrame(tile.item, idx),
    }))
  }

  // Minimal airy scrapbook
  const isMinimal = theme === 'minimal'
  const isPolaroid = theme === 'polaroid'
  const densityScale = count >= 32 ? 0.45 : count >= 18 ? 0.65 : 1

  const basePad = (isMinimal ? 0.038 : isPolaroid ? 0.026 : 0.02) * densityScale * Math.min(canvasWidth, canvasHeight)
  const innerW = canvasWidth - basePad * 2
  const innerH = canvasHeight - basePad * 2

  const cols = isPolaroid
    ? chooseAutoColumns(count, innerW, innerH, 0.84)
    : chooseAutoColumns(count, innerW, innerH, isMinimal ? 0.94 : 0.9)

  const rows = Math.ceil(count / cols)
  const baseGap = (isMinimal
    ? Math.min(innerW, innerH) * 0.018
    : isPolaroid
      ? Math.min(innerW, innerH) * 0.014
      : Math.min(innerW, innerH) * 0.008) * densityScale

  const overlapFraction = isMinimal ? 0 : clamp((cfg.overlap || 0) / 100, 0, count >= 30 ? 0.12 : 0.2)
  const cellW = (innerW - baseGap * (cols - 1)) / cols
  const cellH = (innerH - baseGap * (rows - 1)) / rows

  const maxRot = isMinimal ? 0 : clamp(cfg.rotation ?? themeMeta.defaultRotation, 0, 12)
  const tiles = []

  items.forEach((item, index) => {
    const row = Math.floor(index / cols)
    const colsInRow = row === rows - 1 ? count - row * cols : cols
    const col = index % cols

    // Center final partial row cleanly
    const rowTotalW = colsInRow * cellW + (colsInRow - 1) * baseGap
    const rowStartX = basePad + (innerW - rowTotalW) / 2

    const jitterX =
      isMinimal || overlapFraction === 0
        ? 0
        : (deterministicUnit(index, 11) - 0.5) * cellW * overlapFraction * 0.45
    const jitterY =
      isMinimal || overlapFraction === 0
        ? 0
        : (deterministicUnit(index, 23) - 0.5) * cellH * overlapFraction * 0.45

    const sizeBoost =
      overlapFraction > 0 && !isPolaroid
        ? 1 + overlapFraction * (0.45 + deterministicUnit(index, 7) * 0.38)
        : 1

    let w = cellW * sizeBoost
    let h = cellH * sizeBoost

    // Clamp max tile size to canvas
    w = Math.min(w, canvasWidth * 0.94)
    h = Math.min(h, canvasHeight * 0.94)

    let x = rowStartX + col * (cellW + baseGap) - (w - cellW) / 2 + jitterX
    let y = basePad + row * (cellH + baseGap) - (h - cellH) / 2 + jitterY

    // Keep strictly inside canvas bounds
    const rotDeg =
      maxRot > 0
        ? (deterministicUnit(index, 41) - 0.5) * 2 * maxRot
        : 0

    const safety = maxRot > 0 ? Math.min(w, h) * 0.03 : 0
    x = clamp(x, safety, Math.max(safety, canvasWidth - w - safety))
    y = clamp(y, safety, Math.max(safety, canvasHeight - h - safety))

    tiles.push({
      item,
      index,
      x,
      y,
      width: w,
      height: h,
      rotation: rotDeg,
      zIndex: 1 + (index % 5),
      effectiveFrame: resolveFrame(item, index),
      hasTape: cfg.decorations && (theme === 'classic' || theme === 'vintage' || theme === 'polaroid') && index % 2 === 0,
      hasPin: cfg.decorations && theme === 'polaroid' && index % 2 === 1,
    })
  })

  return tiles
}

// ======================================
// 3. CANVAS EXPORT DRAWING HELPERS
// ======================================

export function drawPaperBackground(ctx, width, height, paperId, fallbackColor) {
  const paper = PAPER_BACKGROUNDS.find(p => p.id === paperId)
  ctx.fillStyle = paper ? paper.color : fallbackColor || '#FAF4EC'
  ctx.fillRect(0, 0, width, height)

  const step = Math.max(18, Math.round(Math.min(width, height) / 36))

  if (paperId === 'dots') {
    ctx.fillStyle = 'rgba(122, 41, 61, 0.14)'
    const r = Math.max(1.2, step * 0.06)
    for (let y = step; y < height; y += step) {
      for (let x = step; x < width; x += step) {
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  } else if (paperId === 'grid') {
    ctx.strokeStyle = 'rgba(122, 74, 65, 0.12)'
    ctx.lineWidth = Math.max(1, step * 0.04)
    for (let y = step; y < height; y += step) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }
    for (let x = step; x < width; x += step) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
    }
  } else if (paperId === 'lined') {
    ctx.strokeStyle = 'rgba(150, 130, 125, 0.22)'
    ctx.lineWidth = Math.max(1, step * 0.045)
    for (let y = step * 1.6; y < height; y += step * 1.15) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }
  } else if (paperId === 'linen' || paperId === 'kraft' || paperId === 'newsprint') {
    // Subtle paper grain specks
    ctx.fillStyle = 'rgba(74, 48, 36, 0.045)'
    const dotCount = Math.min(2600, Math.round((width * height) / 900))
    for (let i = 0; i < dotCount; i++) {
      const gx = deterministicUnit(i, 5) * width
      const gy = deterministicUnit(i, 9) * height
      ctx.fillRect(gx, gy, 1.8, 1.8)
    }
  }
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

function drawTornPath(ctx, x, y, w, h) {
  ctx.beginPath()
  TORN_POLYGON_POINTS.forEach(([px, py], idx) => {
    const tx = x + (px / 100) * w
    const ty = y + (py / 100) * h
    if (idx === 0) ctx.moveTo(tx, ty)
    else ctx.lineTo(tx, ty)
  })
  ctx.closePath()
}

function drawArchPath(ctx, x, y, w, h) {
  const r = w / 2
  ctx.beginPath()
  ctx.moveTo(x, y + h)
  ctx.lineTo(x, y + r)
  ctx.arc(x + r, y + r, r, Math.PI, 0, false)
  ctx.lineTo(x + w, y + h)
  ctx.closePath()
}

function drawBlobPath(ctx, x, y, w, h) {
  const cx = x + w / 2
  const cy = y + h / 2
  const rx = w / 2
  const ry = h / 2
  ctx.beginPath()
  ctx.moveTo(cx - rx * 0.92, cy - ry * 0.12)
  ctx.bezierCurveTo(cx - rx * 0.98, cy - ry * 0.88, cx - rx * 0.25, cy - ry * 1.02, cx + rx * 0.28, cy - ry * 0.9)
  ctx.bezierCurveTo(cx + rx * 0.88, cy - ry * 0.78, cx + rx * 1.02, cy - ry * 0.12, cx + rx * 0.88, cy + ry * 0.36)
  ctx.bezierCurveTo(cx + rx * 0.74, cy + ry * 0.88, cx + rx * 0.16, cy + ry * 1.02, cx - rx * 0.34, cy + ry * 0.9)
  ctx.bezierCurveTo(cx - rx * 0.86, cy + ry * 0.78, cx - rx * 0.88, cy + ry * 0.42, cx - rx * 0.92, cy - ry * 0.12)
  ctx.closePath()
}

export function drawFramedImageToCanvas(ctx, element, tile, drawCoverFn, opts = {}) {
  const { x, y, width: w, height: h, rotation = 0, effectiveFrame = 'normal' } = tile
  const bleed = opts.bleed || 0

  ctx.save()
  ctx.translate(x + w / 2, y + h / 2)
  if (rotation) {
    ctx.rotate((rotation * Math.PI) / 180)
  }

  const lx = -w / 2
  const ly = -h / 2
  const pad = Math.min(w, h) * 0.045

  if (effectiveFrame === 'polaroid') {
    const bottomPad = Math.max(pad * 2.8, h * 0.15)
    ctx.shadowColor = 'rgba(74, 23, 36, 0.18)'
    ctx.shadowBlur = Math.max(8, pad * 1.1)
    ctx.shadowOffsetY = Math.max(3, pad * 0.35)
    ctx.fillStyle = '#fffdf9'
    drawRoundedRectPath(ctx, lx, ly, w, h, 3)
    ctx.fill()
    ctx.shadowColor = 'transparent'
    ctx.strokeStyle = '#e7dbd0'
    ctx.lineWidth = Math.max(1, pad * 0.12)
    ctx.stroke()

    drawCoverFn(ctx, element, lx + pad, ly + pad, w - pad * 2, h - pad - bottomPad)
  } else if (effectiveFrame === 'newspaper') {
    ctx.shadowColor = 'rgba(60, 48, 36, 0.16)'
    ctx.shadowBlur = Math.max(6, pad * 0.9)
    ctx.fillStyle = '#eee8db'
    ctx.fillRect(lx, ly, w, h)
    ctx.shadowColor = 'transparent'
    ctx.strokeStyle = '#9e9588'
    ctx.lineWidth = Math.max(1.2, pad * 0.14)
    ctx.strokeRect(lx + pad * 0.4, ly + pad * 0.4, w - pad * 0.8, h - pad * 0.8)

    ctx.save()
    ctx.filter = 'grayscale(82%) contrast(1.06) sepia(18%)'
    drawCoverFn(ctx, element, lx + pad, ly + pad, w - pad * 2, h - pad * 2)
    ctx.restore()
  } else if (effectiveFrame === 'torn') {
    ctx.save()
    ctx.shadowColor = 'rgba(74, 23, 36, 0.16)'
    ctx.shadowBlur = Math.max(6, pad * 0.9)
    drawTornPath(ctx, lx, ly, w, h)
    ctx.fillStyle = '#fffaf0'
    ctx.fill()
    ctx.shadowColor = 'transparent'
    ctx.clip()
    drawCoverFn(ctx, element, lx + pad * 0.55, ly + pad * 0.55, w - pad * 1.1, h - pad * 1.1)
    ctx.restore()
  } else if (effectiveFrame === 'magazine') {
    ctx.shadowColor = 'rgba(74, 23, 36, 0.18)'
    ctx.shadowBlur = Math.max(8, pad)
    ctx.fillStyle = '#fffdf9'
    ctx.fillRect(lx, ly, w, h)
    ctx.shadowColor = 'transparent'
    ctx.strokeStyle = '#4a1724'
    ctx.lineWidth = Math.max(1.5, pad * 0.15)
    ctx.strokeRect(lx + pad * 0.5, ly + pad * 0.5, w - pad, h - pad)
    drawCoverFn(ctx, element, lx + pad * 0.9, ly + pad * 0.9, w - pad * 1.8, h - pad * 1.8)
  } else if (effectiveFrame === 'rounded') {
    ctx.save()
    drawRoundedRectPath(ctx, lx, ly, w, h, Math.min(w, h) * 0.11)
    ctx.clip()
    drawCoverFn(ctx, element, lx, ly, w, h)
    ctx.restore()
  } else if (effectiveFrame === 'vintage') {
    ctx.fillStyle = '#f6ece0'
    ctx.fillRect(lx, ly, w, h)
    ctx.save()
    ctx.filter = 'sepia(34%) saturate(85%) contrast(0.95) brightness(1.03)'
    drawCoverFn(ctx, element, lx + pad * 0.45, ly + pad * 0.45, w - pad * 0.9, h - pad * 0.9)
    ctx.restore()
  } else if (effectiveFrame === 'tape') {
    ctx.fillStyle = '#fffdf9'
    ctx.shadowColor = 'rgba(74, 23, 36, 0.14)'
    ctx.shadowBlur = Math.max(6, pad * 0.8)
    ctx.fillRect(lx, ly, w, h)
    ctx.shadowColor = 'transparent'
    drawCoverFn(ctx, element, lx + pad * 0.5, ly + pad * 0.5, w - pad, h - pad)

    // Draw top washi tape strip
    const tapeW = Math.min(w * 0.44, 120)
    const tapeH = Math.max(10, Math.min(h * 0.11, 28))
    ctx.save()
    ctx.translate(0, ly + tapeH * 0.12)
    ctx.rotate(-0.08)
    ctx.fillStyle = 'rgba(233, 188, 198, 0.84)'
    ctx.fillRect(-tapeW / 2, -tapeH / 2, tapeW, tapeH)
    ctx.restore()
  } else if (effectiveFrame === 'film') {
    ctx.fillStyle = '#241c1b'
    drawRoundedRectPath(ctx, lx, ly, w, h, 4)
    ctx.fill()

    const barH = Math.max(14, h * 0.12)
    drawCoverFn(ctx, element, lx + pad * 0.65, ly + barH, w - pad * 1.3, h - barH * 2)

    // Sprocket holes top & bottom
    ctx.fillStyle = '#faf5f0'
    const holeW = Math.max(6, w * 0.045)
    const holeH = Math.max(5, barH * 0.44)
    const count = Math.max(4, Math.floor(w / (holeW * 2.4)))
    const gapH = (w - count * holeW) / (count + 1)
    for (let i = 0; i < count; i++) {
      const hx = lx + gapH + i * (holeW + gapH)
      drawRoundedRectPath(ctx, hx, ly + (barH - holeH) / 2, holeW, holeH, 2)
      ctx.fill()
      drawRoundedRectPath(ctx, hx, ly + h - barH + (barH - holeH) / 2, holeW, holeH, 2)
      ctx.fill()
    }
  } else if (effectiveFrame === 'circle') {
    const r = Math.min(w, h) / 2
    ctx.save()
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, Math.PI * 2)
    ctx.closePath()
    ctx.clip()
    drawCoverFn(ctx, element, lx, ly, w, h)
    ctx.restore()
  } else if (effectiveFrame === 'oval') {
    ctx.save()
    ctx.beginPath()
    ctx.ellipse(0, 0, w * 0.48, h * 0.48, 0, 0, Math.PI * 2)
    ctx.closePath()
    ctx.clip()
    drawCoverFn(ctx, element, lx, ly, w, h)
    ctx.restore()
  } else if (effectiveFrame === 'arch') {
    ctx.save()
    drawArchPath(ctx, lx, ly, w, h)
    ctx.clip()
    drawCoverFn(ctx, element, lx, ly, w, h)
    ctx.restore()
  } else if (effectiveFrame === 'blob') {
    ctx.save()
    drawBlobPath(ctx, lx, ly, w, h)
    ctx.clip()
    drawCoverFn(ctx, element, lx, ly, w, h)
    ctx.restore()
  } else {
    // 'normal' — clean edge-to-edge photo
    drawCoverFn(ctx, element, lx, ly, w + bleed, h + bleed)
  }

  // Optional subtle scrapbook tape / pushpin decorations
  if (tile.hasTape && effectiveFrame !== 'tape') {
    const tapeW = Math.min(w * 0.36, 95)
    const tapeH = Math.max(9, Math.min(h * 0.085, 22))
    ctx.save()
    ctx.translate(0, ly + tapeH * 0.25)
    ctx.rotate((tile.index % 2 === 0 ? -1 : 1) * 0.09)
    ctx.fillStyle = 'rgba(225, 200, 170, 0.78)'
    ctx.fillRect(-tapeW / 2, -tapeH / 2, tapeW, tapeH)
    ctx.restore()
  } else if (tile.hasPin) {
    const pr = Math.max(5, Math.min(w, h) * 0.04)
    ctx.beginPath()
    ctx.arc(0, ly + pr * 1.4, pr, 0, Math.PI * 2)
    ctx.fillStyle = '#c49b76'
    ctx.fill()
    ctx.strokeStyle = '#7a5a3c'
    ctx.lineWidth = 1
    ctx.stroke()
  }

  ctx.restore()
}
