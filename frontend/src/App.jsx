
import { useEffect, useRef, useState } from 'react'

import {
  Sparkles,
  Upload,
  LayoutGrid,
  Images,
  WandSparkles,
  RefreshCw,
  Trash2,
  Heart,
  Palette,
  Download,
  X,
  ImagePlus,
  Move,
} from 'lucide-react'

import { Rnd } from 'react-rnd'

import './App.css'
import ImageDiscovery from './components/ImageDiscovery.jsx'
import ImageFramePanel from './components/ImageFramePanel.jsx'
import LayoutSettingsPanel from './components/LayoutSettingsPanel.jsx'
import StickerPanel from './components/StickerPanel.jsx'
import TemplateGallery from './components/TemplateGallery.jsx'
import TextEditor from './components/TextEditor.jsx'
import './components/TextEditor.css'
import {
  DEFAULT_EDITORIAL_SETTINGS,
  DEFAULT_SCRAPBOOK_SETTINGS,
  PAPER_BACKGROUNDS,
  TORN_CLIP_PATH,
  computeEditorialLayout,
  computeScrapbookLayout,
  drawPaperBackground,
  drawFramedImageToCanvas,
} from './utils/layoutEngine'
import {
  stickerSvgToDataUrl,
  loadSvgImageForExport,
} from './utils/stickerAssets.jsx'

// ======================================
// BACKGROUND OPTIONS
// ======================================

const backgrounds = [
  { name: 'Cream', color: '#F8EEE7' },
  { name: 'Blush', color: '#F3DDE1' },
  { name: 'Pink', color: '#E8BFCB' },
  { name: 'Beige', color: '#EADFD5' },
  { name: 'White', color: '#FFF9F5' },
]

// ======================================
// CANVAS SIZE OPTIONS
// ======================================

const canvasSizes = [
  {
    id: 'laptop',
    name: 'Laptop Wallpaper',
    width: 1920,
    height: 1080,
    orientation: 'landscape',
  },
  {
    id: 'desktop',
    name: 'Desktop Wallpaper',
    width: 2560,
    height: 1440,
    orientation: 'landscape',
  },
  {
    id: 'phone',
    name: 'Phone Wallpaper',
    width: 1080,
    height: 1920,
    orientation: 'portrait',
  },
  {
    id: 'tablet',
    name: 'Tablet Wallpaper',
    width: 2048,
    height: 1536,
    orientation: 'landscape',
  },
  {
    id: 'a4',
    name: 'A4 Poster',
    width: 210,
    height: 297,
    unit: 'mm',
    orientation: 'portrait',
  },
  {
    id: 'a3',
    name: 'A3 Poster',
    width: 297,
    height: 420,
    unit: 'mm',
    orientation: 'portrait',
  },
  {
    id: 'a2',
    name: 'A2 Poster',
    width: 420,
    height: 594,
    unit: 'mm',
    orientation: 'portrait',
  },
]

// ======================================
// IMAGE HELPERS
// ======================================

function getImageUrls(image) {
  return [
    ...(image.imageUrls || []),
    image.url,
    image.originalUrl,
  ].filter((url, index, urls) =>
    url && urls.indexOf(url) === index
  )
}

function revokeLocalImageUrl(url) {
  if (url?.startsWith('blob:')) {
    URL.revokeObjectURL(url)
  }
}

// ======================================
// SMART ARRANGEMENT
// ======================================

function arrangeImages(images, style) {
  if (!images.length) return []

  const sorted = [...images].sort((a, b) => {
    const areaA = (a.width || 1) * (a.height || 1)
    const areaB = (b.width || 1) * (b.height || 1)
    return areaB - areaA
  })

  const editorialPattern = [
    [2, 2], [1, 2], [1, 1], [2, 1],
    [1, 1], [1, 1], [2, 2], [1, 1],
    [1, 2], [1, 1], [2, 1], [1, 1],
  ]

  const scrapbookPattern = [
    [2, 2], [1, 2], [1, 1], [2, 1],
    [1, 1], [1, 2], [2, 1], [1, 1],
  ]

  return sorted.map((image, index) => {
    let colSpan = 1
    let rowSpan = 1
    let rotation = 0

    if (style === 'editorial') {
      const pattern =
        editorialPattern[index % editorialPattern.length]

      colSpan = pattern[0]
      rowSpan = pattern[1]
    }

    if (style === 'grid') {
      colSpan = 1
      rowSpan = 1
    }

    if (style === 'scrapbook') {
      const pattern =
        scrapbookPattern[index % scrapbookPattern.length]

      colSpan = pattern[0]
      rowSpan = pattern[1]
      rotation = 0
    }

    return {
      ...image,
      colSpan,
      rowSpan,
      rotation,
    }
  })
}

// ======================================
// LOAD IMAGE FOR EXPORT
// ======================================

async function loadImageForExport(image) {
  const urls = getImageUrls(image)

  for (const url of urls) {
    const result = await new Promise(resolve => {
      const element = new Image()

      element.onload = () => resolve(element)
      element.onerror = () => resolve(null)

      if (!url.startsWith('blob:')) {
        element.crossOrigin = 'anonymous'
      }

      element.src = url
    })

    if (result) return result
  }

  return null
}

// ======================================
// DRAW COVER IMAGE
// ======================================

function drawCoverImage(ctx, image, x, y, width, height) {
  const sourceWidth = image.naturalWidth
  const sourceHeight = image.naturalHeight

  if (!sourceWidth || !sourceHeight) return

  const sourceRatio = sourceWidth / sourceHeight
  const targetRatio = width / height

  let sx = 0
  let sy = 0
  let sw = sourceWidth
  let sh = sourceHeight

  if (sourceRatio > targetRatio) {
    sw = sourceHeight * targetRatio
    sx = (sourceWidth - sw) / 2
  } else {
    sh = sourceWidth / targetRatio
    sy = (sourceHeight - sh) / 2
  }

  ctx.drawImage(
    image,
    sx,
    sy,
    sw,
    sh,
    x,
    y,
    width,
    height
  )
}

// ======================================
// MAIN APPLICATION
// ======================================

function App() {
  // ======================================
  // MAIN STATES
  // ======================================

  const [images, setImages] = useState([])
  const [stickers, setStickers] = useState([])

  // TEXT EDITOR STATES
  const [textItems, setTextItems] = useState([])
  const [selectedText, setSelectedText] = useState(null)

  const [boardName, setBoardName] = useState('My Dream Life')
  const [layout, setLayout] = useState('editorial')
  const [boardFormat, setBoardFormat] = useState('grid')
  const [background, setBackground] = useState('#F8EEE7')
  const [canvasSize, setCanvasSize] = useState('laptop')
  const [selectedImage, setSelectedImage] = useState(null)
  const [selectedSticker, setSelectedSticker] = useState(null)
  const [isArranged, setIsArranged] = useState(false)
  const [isExporting, setIsExporting] = useState(false)

  // ADVANCED LAYOUT CUSTOMIZATION STATES
  const [editorialSettings, setEditorialSettings] = useState(
    DEFAULT_EDITORIAL_SETTINGS
  )
  const [scrapbookSettings, setScrapbookSettings] = useState(
    DEFAULT_SCRAPBOOK_SETTINGS
  )

  // DRAG-AND-DROP REORDERING
  const [draggedImageId, setDraggedImageId] = useState(null)
  const [dragOverImageId, setDragOverImageId] = useState(null)

  const [showTemplateGallery, setShowTemplateGallery] =
    useState(true)

  const [selectedTemplate, setSelectedTemplate] =
    useState(null)

  // ======================================
  // SELECTED CANVAS DIMENSIONS
  // ======================================

  const selectedCanvasSize =
    canvasSizes.find(size => size.id === canvasSize) ||
    canvasSizes[0]

  const fileInputRef = useRef(null)
  const imagesRef = useRef([])
  const boardRef = useRef(null)
  const [boardDims, setBoardDims] = useState({ width: 1000, height: 562 })

  useEffect(() => {
    const element = boardRef.current
    if (!element) return

    const updateDims = () => {
      const width = element.clientWidth
      const height = element.clientHeight
      if (width > 0 && height > 0) {
        setBoardDims({ width, height })
      }
    }

    updateDims()

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateDims)
      observer.observe(element)
      return () => observer.disconnect()
    }

    window.addEventListener('resize', updateDims)
    return () => window.removeEventListener('resize', updateDims)
  }, [showTemplateGallery, canvasSize, boardFormat])

  // COUNTS
  const imageCount = images.length
  const stickerCount = stickers.length
  const textCount = textItems.length

  const totalItems =
    imageCount + stickerCount + textCount

  // ======================================
  // TEMPLATE SELECTION
  // ======================================

  const clearBoardContent = () => {
    images.forEach(image => {
      revokeLocalImageUrl(image.url)
    })

    setImages([])
    setStickers([])
    setTextItems([])
    setSelectedText(null)
    setSelectedImage(null)
    setSelectedSticker(null)
    setIsArranged(false)
  }

  const applyTemplate = template => {
    if (
      images.length > 0 ||
      stickers.length > 0 ||
      textItems.length > 0
    ) {
      const confirmed = window.confirm(
        'Starting this template will clear the current board. Continue?'
      )

      if (!confirmed) return
    }

    clearBoardContent()

    setSelectedTemplate(template)
    setBoardFormat(template.format)
    setBackground(template.background)
    setLayout(template.layout)
    setBoardName(template.name)

    // Pre-configure Editorial or Scrapbook presets for the template
    if (template.id === 'pink-dreams') {
      setScrapbookSettings({
        ...DEFAULT_SCRAPBOOK_SETTINGS,
        theme: 'classic',
        paper: 'blush',
        frameStyle: 'theme',
        rotation: 4,
        overlap: 8,
        decorations: true,
      })
    } else if (template.id === 'luxury-lifestyle') {
      setScrapbookSettings({
        ...DEFAULT_SCRAPBOOK_SETTINGS,
        theme: 'vintage',
        paper: 'linen',
        frameStyle: 'theme',
        rotation: 4,
        overlap: 8,
        decorations: true,
      })
    } else if (template.format === 'magazine') {
      setEditorialSettings({
        ...DEFAULT_EDITORIAL_SETTINGS,
        arrangement: 'asymmetric',
        columns: 'auto',
        sizePreset: 'hero',
        spacing: 2,
        margin: 0,
      })
    } else if (template.format === 'grid') {
      setEditorialSettings({
        ...DEFAULT_EDITORIAL_SETTINGS,
        arrangement: 'symmetric',
        columns: 'auto',
        spacing: 2,
        margin: 0,
      })
    }

    setShowTemplateGallery(false)
  }

  const startBlankBoard = () => {
    if (
      images.length > 0 ||
      stickers.length > 0 ||
      textItems.length > 0
    ) {
      const confirmed = window.confirm(
        'Starting a blank board will clear the current board. Continue?'
      )

      if (!confirmed) return
    }

    clearBoardContent()

    setSelectedTemplate(null)
    setBoardFormat('grid')
    setBackground('#F8EEE7')
    setLayout('editorial')
    setBoardName('My Dream Life')

    setShowTemplateGallery(false)
  }

  // ======================================
  // TEXT EDITOR FUNCTIONS
  // ======================================

  const addText = (type = 'body', customOptions = {}) => {
    const presets = {
      heading: {
        content: 'Your Heading',
        fontSize: 36,
        fontFamily: 'Playfair Display',
      },

      subheading: {
        content: 'Your Subheading',
        fontSize: 26,
        fontFamily: 'DM Sans',
      },

      body: {
        content: 'Write your dreams here...',
        fontSize: 18,
        fontFamily: 'DM Sans',
      },
    }

    const preset = presets[type] || presets.body

    const newText = {
      id: crypto.randomUUID(),
      ...preset,
      ...customOptions,
      x: 100,
      y: 100,
      width: 250,
      height: 90,
      color: '#4A1724',
      rotation: 0,
      fontWeight: 'normal',
      fontStyle: 'normal',
      textAlign: 'left',
    }

    setTextItems(previous => [...previous, newText])
    setSelectedText(newText.id)
    setSelectedImage(null)
  }

  const updateTextItem = (id, updates) => {
    setTextItems(previous =>
      previous.map(item =>
        item.id === id
          ? { ...item, ...updates }
          : item
      )
    )
  }

  const removeText = id => {
    setTextItems(previous =>
      previous.filter(item => item.id !== id)
    )

    setSelectedText(null)
  }

  const duplicateText = id => {
    const original = textItems.find(
      item => item.id === id
    )

    if (!original) return

    const copy = {
      ...original,
      id: crypto.randomUUID(),
      x: original.x + 30,
      y: original.y + 30,
    }

    setTextItems(previous => [...previous, copy])
    setSelectedText(copy.id)
  }

  // ======================================
  // STICKER FUNCTIONS (SVG + Layering)
  // ======================================

  const addSticker = stickerAsset => {
    const isObject = typeof stickerAsset === 'object' && stickerAsset !== null
    const maxOrder = stickers.reduce((max, s) => Math.max(max, s.order || 0), 0)

    const newSticker = {
      id: crypto.randomUUID(),
      assetId: isObject ? stickerAsset.id : null,
      name: isObject ? stickerAsset.name : 'Sticker',
      svg: isObject ? stickerAsset.svg : null,
      emoji: isObject ? null : stickerAsset,
      x: 70 + (stickers.length % 6) * 26,
      y: 90 + (stickers.length % 5) * 26,
      width: isObject ? stickerAsset.defaultWidth || 90 : 65,
      height: isObject ? stickerAsset.defaultHeight || 90 : 65,
      rotation: 0,
      layer: 'front', // 'front' | 'back'
      order: maxOrder + 1,
    }

    setStickers(previous => [...previous, newSticker])
    setSelectedSticker(newSticker.id)
    setSelectedImage(null)
    setSelectedText(null)
  }

  const removeSticker = id => {
    setStickers(previous =>
      previous.filter(sticker => sticker.id !== id)
    )
    if (selectedSticker === id) {
      setSelectedSticker(null)
    }
  }

  const duplicateSticker = id => {
    const original = stickers.find(
      sticker => sticker.id === id
    )

    if (!original) return

    const maxOrder = stickers.reduce((max, s) => Math.max(max, s.order || 0), 0)
    const copy = {
      ...original,
      id: crypto.randomUUID(),
      x: original.x + 25,
      y: original.y + 25,
      order: maxOrder + 1,
    }

    setStickers(previous => [...previous, copy])
    setSelectedSticker(copy.id)
  }

  const rotateSticker = (id, delta = 15) => {
    setStickers(previous =>
      previous.map(sticker =>
        sticker.id === id
          ? {
              ...sticker,
              rotation: (sticker.rotation || 0) + delta,
            }
          : sticker
      )
    )
  }

  const shiftStickerOrder = (id, direction) => {
    setStickers(previous => {
      const sorted = [...previous].sort(
        (a, b) => (a.order || 0) - (b.order || 0)
      )
      const idx = sorted.findIndex(item => item.id === id)
      const swapIdx = idx + direction
      if (idx === -1 || swapIdx < 0 || swapIdx >= sorted.length) {
        return previous
      }
      const next = [...sorted]
      ;[next[idx], next[swapIdx]] = [next[swapIdx], next[idx]]
      return next.map((item, i) => ({ ...item, order: i + 1 }))
    })
  }

  const toggleStickerLayer = id => {
    setStickers(previous =>
      previous.map(sticker =>
        sticker.id === id
          ? {
              ...sticker,
              layer: sticker.layer === 'back' ? 'front' : 'back',
            }
          : sticker
      )
    )
  }

  // ======================================
  // CLEANUP LOCAL IMAGES
  // ======================================

  imagesRef.current = images

  useEffect(() => {
    return () => {
      imagesRef.current.forEach(image => {
        revokeLocalImageUrl(image.url)
      })
    }
  }, [])

  // ======================================
  // ADD PIXABAY / DISCOVERED IMAGE
  // ======================================

  const addDiscoveredImage = image => {
    const alreadyAdded = images.some(item =>
      item.sourceUrl &&
      item.sourceUrl === image.sourceUrl
    )

    if (alreadyAdded) return false

    const imageUrls = getImageUrls(image)

    if (!imageUrls.length) return false

    const newImage = {
      id: crypto.randomUUID(),
      url: imageUrls[0],
      imageUrls,
      name: image.title || 'Inspiration Image',

      width: image.width || 1,
      height: image.height || 1,

      colSpan: 1,
      rowSpan: 1,
      rotation: 0,

      frameStyle: 'auto',
      caption: '',

      sourceUrl: image.sourceUrl,
      originalUrl: image.originalUrl,
      attribution: image.attribution,
    }

    setImages(previous => [...previous, newImage])
    setSelectedImage(null)
    setIsArranged(false)

    return true
  }

  // ======================================
  // UPLOAD IMAGES
  // ======================================

  const handleImageUpload = event => {
    const files = Array.from(event.target.files || [])

    const validFiles = files.filter(file =>
      file.type.startsWith('image/')
    )

    const newImages = validFiles.map(file => {
      const url = URL.createObjectURL(file)

      return {
        id: crypto.randomUUID(),
        url,
        imageUrls: [url],
        name: file.name,

        width: 1,
        height: 1,

        colSpan: 1,
        rowSpan: 1,
        rotation: 0,

        frameStyle: 'auto',
        caption: '',
      }
    })

    setImages(previous => [...previous, ...newImages])
    setIsArranged(false)

    event.target.value = ''
  }

  // ======================================
  // READ IMAGE DIMENSIONS
  // ======================================

  const handleImageLoad = (id, event) => {
    const { naturalWidth, naturalHeight } =
      event.currentTarget

    setImages(previous =>
      previous.map(image =>
        image.id === id
          ? {
              ...image,
              width: naturalWidth,
              height: naturalHeight,
            }
          : image
      )
    )
  }

  // ======================================
  // REMOVE IMAGE
  // ======================================

  const removeImage = id => {
    setImages(previous => {
      const imageToRemove = previous.find(
        image => image.id === id
      )

      if (imageToRemove) {
        revokeLocalImageUrl(imageToRemove.url)
      }

      return previous.filter(image => image.id !== id)
    })

    setSelectedImage(null)
    setIsArranged(false)
  }

  // ======================================
  // IMAGE STYLE, ORDERING & DRAG-AND-DROP
  // ======================================

  const changeImageFrameStyle = (id, newStyle) => {
    setImages(previous =>
      previous.map(image =>
        image.id === id
          ? {
              ...image,
              frameStyle: newStyle,
            }
          : image
      )
    )
  }

  const applyFrameToAll = frameStyle => {
    setImages(previous =>
      previous.map(image => ({
        ...image,
        frameStyle,
      }))
    )
  }

  const moveImageByOffset = (id, delta) => {
    setImages(previous => {
      const idx = previous.findIndex(item => item.id === id)
      const target = idx + delta
      if (idx === -1 || target < 0 || target >= previous.length) {
        return previous
      }
      const next = [...previous]
      ;[next[idx], next[target]] = [next[target], next[idx]]
      return next
    })
  }

  const makeHeroImage = id => {
    setImages(previous => {
      const idx = previous.findIndex(item => item.id === id)
      if (idx <= 0) return previous
      const next = [...previous]
      const [picked] = next.splice(idx, 1)
      next.unshift(picked)
      return next
    })
  }

  const handleImageDrop = targetId => {
    if (!draggedImageId || draggedImageId === targetId) {
      setDraggedImageId(null)
      setDragOverImageId(null)
      return
    }

    setImages(previous => {
      const fromIdx = previous.findIndex(item => item.id === draggedImageId)
      const toIdx = previous.findIndex(item => item.id === targetId)
      if (fromIdx === -1 || toIdx === -1) return previous
      const next = [...previous]
      const [moved] = next.splice(fromIdx, 1)
      next.splice(toIdx, 0, moved)
      return next
    })

    setDraggedImageId(null)
    setDragOverImageId(null)
  }

  // ======================================
  // LAYOUT SETTINGS HANDLERS
  // ======================================

  const updateEditorialSettings = updates => {
    setEditorialSettings(prev => ({ ...prev, ...updates }))
    if (boardFormat === 'freeform') {
      setImages(prev => clearFreeformOverrides(prev))
    }
  }

  const updateScrapbookSettings = updates => {
    setScrapbookSettings(prev => ({ ...prev, ...updates }))
    if (boardFormat === 'freeform') {
      setImages(prev => clearFreeformOverrides(prev))
    }
  }

  const selectScrapbookTheme = theme => {
    setScrapbookSettings({
      theme: theme.id,
      paper: theme.defaultPaper,
      frameStyle: 'theme',
      rotation: theme.defaultRotation,
      overlap: theme.defaultOverlap,
      decorations: theme.id !== 'minimal' && theme.id !== 'pinterest',
    })
    const paperMeta = PAPER_BACKGROUNDS.find(p => p.id === theme.defaultPaper)
    if (paperMeta) {
      setBackground(paperMeta.color)
    }
    setLayout('scrapbook')
    if (boardFormat === 'freeform') {
      setImages(prev => clearFreeformOverrides(prev))
    }
  }

  const activeStudioMode = layout === 'scrapbook' ? 'scrapbook' : 'editorial'

  const handleStudioModeChange = mode => {
    if (mode === 'scrapbook') {
      setLayout('scrapbook')
      if (boardFormat === 'grid') {
        setBoardFormat('single')
      }
    } else {
      setLayout('editorial')
    }
  }

  // ======================================
  // AUTO ARRANGE
  // ======================================

  const clearFreeformOverrides = list =>
    list.map(image => {
      if (!image.freeformNormRect) return image
      const { freeformNormRect: _ignored, ...rest } = image
      return rest
    })

  const autoArrange = (chosenLayout = layout) => {
    if (!images.length) {
      alert('Please add some pictures first!')
      return
    }

    const arranged = clearFreeformOverrides(arrangeImages(images, chosenLayout))

    setLayout(chosenLayout)
    setImages(arranged)
    setSelectedImage(null)
    setIsArranged(true)
  }

  const changeLayout = newLayout => {
    setLayout(newLayout)

    if (images.length) {
      setImages(clearFreeformOverrides(arrangeImages(images, newLayout)))
      setSelectedImage(null)
      setIsArranged(true)
    }
  }

  // ======================================
  // RESET BOARD
  // ======================================

  const resetBoard = () => {
    clearBoardContent()
  }

  // ======================================
  // IMAGE CARD COMPONENT
  // ======================================

  const renderImageCard = (image, index) => (
    <div
      key={image.id}
      className={`board-image frame-${image.frameStyle || 'normal'} ${
        selectedImage === image.id ? 'active-image' : ''
      }`}
      style={{
        '--tilt': `${image.rotation || 0}deg`,
        '--col-span': image.colSpan || 1,
        '--row-span': image.rowSpan || 1,
      }}
      onClick={() => {
        setSelectedImage(image.id)
        setSelectedText(null)
      }}
    >
      <img
        src={image.url}
        alt={image.name || 'VisionAI inspiration'}
        loading="lazy"
        onLoad={event => handleImageLoad(image.id, event)}
        onError={event => {
          const img = event.currentTarget
          const urls = getImageUrls(image)

          const currentIndex = Number(
            img.dataset.fallbackIndex || 0
          )

          const nextIndex = currentIndex + 1

          if (nextIndex < urls.length) {
            img.dataset.fallbackIndex = String(nextIndex)
            img.src = urls[nextIndex]
          } else {
            img.style.display = 'none'
            img.parentElement.classList.add('image-load-failed')

            console.error(
              'Could not load image:',
              image.name
            )
          }
        }}
      />

      <div className="image-controls">
        <span>{String(index + 1).padStart(2, '0')}</span>

        <button
          onClick={event => {
            event.stopPropagation()
            removeImage(image.id)
          }}
          title="Remove image"
          aria-label="Remove image"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  )

  const isSeamlessCollage =
    boardFormat === 'single' ||
    boardFormat === 'grid' ||
    boardFormat === 'magazine'

  const isScrapbookActive = activeStudioMode === 'scrapbook'

  const renderStickerLayer = layerName => {
    const layerStickers = [...stickers]
      .filter(s => (s.layer || 'front') === layerName)
      .sort((a, b) => (a.order || 0) - (b.order || 0))

    if (!layerStickers.length) return null

    return (
      <div
        className={`sticker-layer sticker-layer-${layerName}`}
      >
        {layerStickers.map(sticker => {
          const isSelected = selectedSticker === sticker.id
          return (
            <Rnd
              key={sticker.id}
              bounds="parent"
              size={{
                width: sticker.width,
                height: sticker.height,
              }}
              position={{
                x: sticker.x,
                y: sticker.y,
              }}
              onDragStart={() => {
                setSelectedSticker(sticker.id)
                setSelectedImage(null)
                setSelectedText(null)
              }}
              onDragStop={(event, data) => {
                setStickers(previous =>
                  previous.map(item =>
                    item.id === sticker.id
                      ? { ...item, x: data.x, y: data.y }
                      : item
                  )
                )
              }}
              onResizeStop={(
                event,
                direction,
                ref,
                delta,
                position
              ) => {
                setStickers(previous =>
                  previous.map(item =>
                    item.id === sticker.id
                      ? {
                          ...item,
                          width: ref.offsetWidth,
                          height: ref.offsetHeight,
                          x: position.x,
                          y: position.y,
                        }
                      : item
                  )
                )
              }}
              enableResizing
              dragHandleClassName="sticker-content"
              className={`sticker-rnd ${isSelected ? 'selected-sticker' : ''}`}
            >
              <div
                className="sticker-content"
                style={{
                  transform: `rotate(${sticker.rotation || 0}deg)`,
                }}
                onClick={event => {
                  event.stopPropagation()
                  setSelectedSticker(sticker.id)
                  setSelectedImage(null)
                  setSelectedText(null)
                }}
              >
                {sticker.svg ? (
                  <img
                    src={stickerSvgToDataUrl(sticker.svg)}
                    alt={sticker.name || 'Sticker'}
                    className="sticker-svg-img"
                    draggable={false}
                  />
                ) : (
                  <span className="sticker-emoji">{sticker.emoji}</span>
                )}
              </div>

              <div className="sticker-actions">
                <button
                  type="button"
                  onClick={event => {
                    event.stopPropagation()
                    rotateSticker(sticker.id, 15)
                  }}
                  title="Rotate"
                >
                  ↻
                </button>
                <button
                  type="button"
                  onClick={event => {
                    event.stopPropagation()
                    duplicateSticker(sticker.id)
                  }}
                  title="Duplicate"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={event => {
                    event.stopPropagation()
                    removeSticker(sticker.id)
                  }}
                  title="Delete"
                >
                  ×
                </button>
              </div>
            </Rnd>
          )
        })}
      </div>
    )
  }

  const renderSeamlessCollage = () => {
    const boardW = selectedCanvasSize.width
    const boardH = selectedCanvasSize.height

    const tiles = isScrapbookActive
      ? computeScrapbookLayout(images, boardW, boardH, scrapbookSettings)
      : computeEditorialLayout(images, boardW, boardH, {
          ...editorialSettings,
          arrangement:
            layout === 'grid' ? 'symmetric' : editorialSettings.arrangement,
        })

    return (
      <div className="seamless-collage-grid">
        {tiles.map(tile => {
          const { item: image, index, x, y, width, height, rotation, zIndex, effectiveFrame, hasTape, hasPin } = tile
          const isDragging = draggedImageId === image.id
          const isDragOver = dragOverImageId === image.id

          return (
            <div
              key={image.id}
              draggable
              onDragStart={event => {
                setDraggedImageId(image.id)
                event.dataTransfer.effectAllowed = 'move'
              }}
              onDragOver={event => {
                event.preventDefault()
                if (draggedImageId && draggedImageId !== image.id) {
                  setDragOverImageId(image.id)
                }
              }}
              onDragLeave={() => {
                if (dragOverImageId === image.id) {
                  setDragOverImageId(null)
                }
              }}
              onDrop={event => {
                event.preventDefault()
                handleImageDrop(image.id)
              }}
              onDragEnd={() => {
                setDraggedImageId(null)
                setDragOverImageId(null)
              }}
              className={`board-image collage-tile frame-${effectiveFrame || 'normal'} ${
                selectedImage === image.id ? 'active-image' : ''
              } ${isDragging ? 'dragging-tile' : ''} ${
                isDragOver ? 'drag-over-tile' : ''
              }`}
              style={{
                left: `${(x / boardW) * 100}%`,
                top: `${(y / boardH) * 100}%`,
                width: `${(width / boardW) * 100}%`,
                height: `${(height / boardH) * 100}%`,
                transform: rotation ? `rotate(${rotation}deg)` : undefined,
                zIndex: selectedImage === image.id ? 9 : zIndex || 1,
                clipPath:
                  effectiveFrame === 'torn' ? TORN_CLIP_PATH : undefined,
              }}
              onClick={event => {
                event.stopPropagation()
                setSelectedImage(image.id)
                setSelectedText(null)
                setSelectedSticker(null)
              }}
            >
              <img
                src={image.url}
                alt={image.name || 'VisionAI inspiration'}
                loading="lazy"
                draggable={false}
                onLoad={event => handleImageLoad(image.id, event)}
                onError={event => {
                  const img = event.currentTarget
                  const urls = getImageUrls(image)
                  const currentIndex = Number(img.dataset.fallbackIndex || 0)
                  const nextIndex = currentIndex + 1

                  if (nextIndex < urls.length) {
                    img.dataset.fallbackIndex = String(nextIndex)
                    img.src = urls[nextIndex]
                  } else {
                    img.style.display = 'none'
                    img.parentElement.classList.add('image-load-failed')
                    console.error('Could not load image:', image.name)
                  }
                }}
              />

              {(hasTape || effectiveFrame === 'tape') && (
                <span className="scrapbook-tape-deco" aria-hidden="true" />
              )}
              {hasPin && (
                <span className="scrapbook-pin-deco" aria-hidden="true" />
              )}

              <div className="image-controls">
                <span>{String(index + 1).padStart(2, '0')}</span>

                <button
                  type="button"
                  onClick={event => {
                    event.stopPropagation()
                    removeImage(image.id)
                  }}
                  title="Remove image"
                  aria-label="Remove image"
                >
                  <X size={15} />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  const renderNotebookPage = (pageImages, pageW, pageH) => {
    const tiles = isScrapbookActive
      ? computeScrapbookLayout(pageImages, pageW, pageH, scrapbookSettings)
      : computeEditorialLayout(pageImages, pageW, pageH, {
          ...editorialSettings,
          arrangement:
            layout === 'grid' ? 'symmetric' : editorialSettings.arrangement,
        })

    return (
      <div className="seamless-collage-grid notebook-collage-stage">
        {tiles.map(tile => {
          const {
            item: image,
            index,
            x,
            y,
            width,
            height,
            rotation,
            zIndex,
            effectiveFrame,
            hasTape,
            hasPin,
          } = tile

          const globalIndex = images.findIndex(item => item.id === image.id)

          return (
            <div
              key={image.id}
              draggable
              onDragStart={event => {
                setDraggedImageId(image.id)
                event.dataTransfer.effectAllowed = 'move'
              }}
              onDragOver={event => {
                event.preventDefault()
                if (draggedImageId && draggedImageId !== image.id) {
                  setDragOverImageId(image.id)
                }
              }}
              onDragLeave={() => {
                if (dragOverImageId === image.id) {
                  setDragOverImageId(null)
                }
              }}
              onDrop={event => {
                event.preventDefault()
                handleImageDrop(image.id)
              }}
              onDragEnd={() => {
                setDraggedImageId(null)
                setDragOverImageId(null)
              }}
              className={`board-image collage-tile frame-${effectiveFrame || 'normal'} ${
                selectedImage === image.id ? 'active-image' : ''
              } ${draggedImageId === image.id ? 'dragging-tile' : ''} ${
                dragOverImageId === image.id ? 'drag-over-tile' : ''
              }`}
              style={{
                left: `${(x / pageW) * 100}%`,
                top: `${(y / pageH) * 100}%`,
                width: `${(width / pageW) * 100}%`,
                height: `${(height / pageH) * 100}%`,
                transform: rotation ? `rotate(${rotation}deg)` : undefined,
                zIndex: selectedImage === image.id ? 9 : zIndex || 1,
                clipPath:
                  effectiveFrame === 'torn' ? TORN_CLIP_PATH : undefined,
              }}
              onClick={event => {
                event.stopPropagation()
                setSelectedImage(image.id)
                setSelectedText(null)
                setSelectedSticker(null)
              }}
            >
              <img
                src={image.url}
                alt={image.name || 'VisionAI inspiration'}
                loading="lazy"
                draggable={false}
                onLoad={event => handleImageLoad(image.id, event)}
                onError={event => {
                  const img = event.currentTarget
                  const urls = getImageUrls(image)
                  const currentIndex = Number(img.dataset.fallbackIndex || 0)
                  const nextIndex = currentIndex + 1

                  if (nextIndex < urls.length) {
                    img.dataset.fallbackIndex = String(nextIndex)
                    img.src = urls[nextIndex]
                  } else {
                    img.style.display = 'none'
                    img.parentElement.classList.add('image-load-failed')
                  }
                }}
              />

              {(hasTape || effectiveFrame === 'tape') && (
                <span className="scrapbook-tape-deco" aria-hidden="true" />
              )}
              {hasPin && (
                <span className="scrapbook-pin-deco" aria-hidden="true" />
              )}

              <div className="image-controls">
                <span>{String((globalIndex >= 0 ? globalIndex : index) + 1).padStart(2, '0')}</span>

                <button
                  type="button"
                  onClick={event => {
                    event.stopPropagation()
                    removeImage(image.id)
                  }}
                  title="Remove image"
                  aria-label="Remove image"
                >
                  <X size={15} />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  const renderFreeformBoard = () => {
    const stageW = Math.max(200, boardDims.width || selectedCanvasSize.width)
    const stageH = Math.max(200, boardDims.height || selectedCanvasSize.height)

    const autoTiles = isScrapbookActive
      ? computeScrapbookLayout(images, stageW, stageH, scrapbookSettings)
      : computeEditorialLayout(images, stageW, stageH, {
          ...editorialSettings,
          arrangement:
            layout === 'grid' ? 'symmetric' : editorialSettings.arrangement,
        })

    return (
      <div className="freeform-page">
        <div className="canvas-images freeform-stage">
          {autoTiles.map(tile => {
            const {
              item: image,
              index,
              rotation,
              zIndex,
              effectiveFrame,
              hasTape,
              hasPin,
            } = tile

            const norm = image.freeformNormRect
            const posX = norm ? norm.x * stageW : tile.x
            const posY = norm ? norm.y * stageH : tile.y
            const sizeW = norm ? Math.max(36, norm.width * stageW) : tile.width
            const sizeH = norm ? Math.max(36, norm.height * stageH) : tile.height

            const clampedX = Math.max(0, Math.min(posX, Math.max(0, stageW - sizeW)))
            const clampedY = Math.max(0, Math.min(posY, Math.max(0, stageH - sizeH)))

            return (
              <Rnd
                key={image.id}
                size={{ width: sizeW, height: sizeH }}
                position={{ x: clampedX, y: clampedY }}
                bounds="parent"
                enableResizing
                onDragStart={() => {
                  setSelectedImage(image.id)
                  setSelectedText(null)
                  setSelectedSticker(null)
                }}
                onDragStop={(event, data) => {
                  setImages(prev =>
                    prev.map(item =>
                      item.id === image.id
                        ? {
                            ...item,
                            freeformNormRect: {
                              x: data.x / stageW,
                              y: data.y / stageH,
                              width: sizeW / stageW,
                              height: sizeH / stageH,
                            },
                          }
                        : item
                    )
                  )
                }}
                onResizeStop={(event, direction, ref, delta, position) => {
                  setImages(prev =>
                    prev.map(item =>
                      item.id === image.id
                        ? {
                            ...item,
                            freeformNormRect: {
                              x: position.x / stageW,
                              y: position.y / stageH,
                              width: ref.offsetWidth / stageW,
                              height: ref.offsetHeight / stageH,
                            },
                          }
                        : item
                    )
                  )
                }}
                style={{
                  zIndex: selectedImage === image.id ? 10 : zIndex || 1,
                }}
                className="freeform-image-rnd"
              >
                <div
                  className={`board-image collage-tile freeform-tile frame-${effectiveFrame || 'normal'} ${
                    selectedImage === image.id ? 'active-image' : ''
                  }`}
                  style={{
                    width: '100%',
                    height: '100%',
                    position: 'relative',
                    transform: rotation ? `rotate(${rotation}deg)` : undefined,
                    clipPath:
                      effectiveFrame === 'torn' ? TORN_CLIP_PATH : undefined,
                  }}
                  onClick={event => {
                    event.stopPropagation()
                    setSelectedImage(image.id)
                    setSelectedText(null)
                    setSelectedSticker(null)
                  }}
                >
                  <img
                    src={image.url}
                    alt={image.name || 'VisionAI inspiration'}
                    loading="lazy"
                    draggable={false}
                    onLoad={event => handleImageLoad(image.id, event)}
                    onError={event => {
                      const img = event.currentTarget
                      const urls = getImageUrls(image)
                      const currentIndex = Number(img.dataset.fallbackIndex || 0)
                      const nextIndex = currentIndex + 1

                      if (nextIndex < urls.length) {
                        img.dataset.fallbackIndex = String(nextIndex)
                        img.src = urls[nextIndex]
                      } else {
                        img.style.display = 'none'
                        img.parentElement.classList.add('image-load-failed')
                      }
                    }}
                  />

                  {(hasTape || effectiveFrame === 'tape') && (
                    <span className="scrapbook-tape-deco" aria-hidden="true" />
                  )}
                  {hasPin && (
                    <span className="scrapbook-pin-deco" aria-hidden="true" />
                  )}

                  <div className="image-controls">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <button
                      type="button"
                      onClick={event => {
                        event.stopPropagation()
                        removeImage(image.id)
                      }}
                      title="Remove image"
                      aria-label="Remove image"
                    >
                      <X size={15} />
                    </button>
                  </div>
                </div>
              </Rnd>
            )
          })}
        </div>
      </div>
    )
  }

  // ======================================
  // EXPORT VISION BOARD
  // ======================================

  
const downloadBoard = async () => {
  if (!images.length && !textItems.length && !stickers.length) {
    alert('Please add something to your board first!')
    return
  }

  if (isExporting) return

  setIsExporting(true)

  try {
    if (document.fonts?.ready) {
      await document.fonts.ready
    }

    // Get the selected export dimensions
    const exportWidth = selectedCanvasSize.unit === 'mm'
      ? Math.round((selectedCanvasSize.width / 25.4) * 300)
      : selectedCanvasSize.width

    const exportHeight = selectedCanvasSize.unit === 'mm'
      ? Math.round((selectedCanvasSize.height / 25.4) * 300)
      : selectedCanvasSize.height

    const canvas = document.createElement('canvas')

    canvas.width = exportWidth
    canvas.height = exportHeight

    const ctx = canvas.getContext('2d')

    if (!ctx) {
      throw new Error('Canvas context unavailable')
    }

    // Find the visible board to scale text and stickers correctly
    const boardElement = document.querySelector('.board-canvas')
    const boardRect = boardElement?.getBoundingClientRect()

    const scaleX = boardRect?.width
      ? exportWidth / boardRect.width
      : 1

    const scaleY = boardRect?.height
      ? exportHeight / boardRect.height
      : 1

    // Paper texture or solid background
    if (isScrapbookActive) {
      drawPaperBackground(
        ctx,
        exportWidth,
        exportHeight,
        scrapbookSettings.paper,
        background
      )
    } else {
      ctx.fillStyle = background
      ctx.fillRect(0, 0, exportWidth, exportHeight)
    }

    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'

    // Helper to draw a sorted sticker layer
    const drawStickerList = async list => {
      for (const sticker of list) {
        const stickerWidth = sticker.width * scaleX
        const stickerHeight = sticker.height * scaleY

        ctx.save()
        ctx.translate(
          sticker.x * scaleX + stickerWidth / 2,
          sticker.y * scaleY + stickerHeight / 2
        )
        ctx.rotate(((sticker.rotation || 0) * Math.PI) / 180)

        if (sticker.svg) {
          const svgImg = await loadSvgImageForExport(sticker.svg)
          if (svgImg) {
            ctx.drawImage(
              svgImg,
              -stickerWidth / 2,
              -stickerHeight / 2,
              stickerWidth,
              stickerHeight
            )
          }
        } else if (sticker.emoji) {
          ctx.font = `${stickerHeight * 0.75}px Arial`
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText(sticker.emoji, 0, 0)
        }

        ctx.restore()
      }
    }

    // 1. Draw stickers placed BEHIND images
    const backStickers = [...stickers]
      .filter(s => s.layer === 'back')
      .sort((a, b) => (a.order || 0) - (b.order || 0))
    await drawStickerList(backStickers)

    // 2. Load images & compute layout matching the live board
    const loadedImages = (
      await Promise.all(
        images.map(async image => {
          const element = await loadImageForExport(image)

          return element
            ? {
                ...image,
                element,
                naturalWidth: element.naturalWidth || image.width || 1,
                naturalHeight: element.naturalHeight || image.height || 1,
              }
            : null
        })
      )
    ).filter(Boolean)

    const tiles = isScrapbookActive
      ? computeScrapbookLayout(
          loadedImages,
          exportWidth,
          exportHeight,
          scrapbookSettings
        )
      : computeEditorialLayout(loadedImages, exportWidth, exportHeight, {
          ...editorialSettings,
          arrangement:
            layout === 'grid' ? 'symmetric' : editorialSettings.arrangement,
        })

    // Draw images sorted by zIndex so overlap ordering matches preview
    const orderedTiles = [...tiles].sort(
      (a, b) => (a.zIndex || 1) - (b.zIndex || 1)
    )

    const useBleed =
      !isScrapbookActive &&
      (editorialSettings.spacing || 0) === 0 &&
      (editorialSettings.margin || 0) === 0

    orderedTiles.forEach(tile => {
      drawFramedImageToCanvas(ctx, tile.item.element, tile, drawCoverImage, {
        bleed: useBleed ? 0.8 : 0,
      })
    })

    // 3. Draw stickers placed OVER images
    const frontStickers = [...stickers]
      .filter(s => (s.layer || 'front') !== 'back')
      .sort((a, b) => (a.order || 0) - (b.order || 0))
    await drawStickerList(frontStickers)

    // 4. Draw text items
    textItems.forEach(item => {
      ctx.save()

      const fontSize = (item.fontSize || 20) * scaleY
      const boxWidth = (item.width || 250) * scaleX
      const boxHeight = (item.height || 90) * scaleY
      const boxX = item.x * scaleX
      const boxY = item.y * scaleY
      const align = item.textAlign || 'left'

      ctx.translate(boxX + boxWidth / 2, boxY + boxHeight / 2)
      ctx.rotate(((item.rotation || 0) * Math.PI) / 180)
      ctx.translate(-boxWidth / 2, -boxHeight / 2)

      ctx.font = `${item.fontStyle || 'normal'} ${
        item.fontWeight || 'normal'
      } ${fontSize}px "${item.fontFamily || 'Arial'}", sans-serif`

      ctx.fillStyle = item.color || '#4A1724'
      ctx.textAlign = align
      ctx.textBaseline = 'top'

      const anchorX =
        align === 'center'
          ? boxWidth / 2
          : align === 'right'
            ? boxWidth - 5 * scaleX
            : 5 * scaleX

      const textLines = (item.content || '').split('\n')

      textLines.forEach((line, index) => {
        ctx.fillText(
          line,
          anchorX,
          5 * scaleY + index * fontSize * 1.3
        )
      })

      ctx.restore()
    })

    // Download
    const safeName = (boardName || 'Vision-Board')
      .trim()
      .replace(/[^a-zA-Z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'Vision-Board'

    const link = document.createElement('a')

    link.download = `${safeName}-${canvasSize}.png`
    link.href = canvas.toDataURL('image/png')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  } catch (error) {
    console.error('Export error:', error)

    alert(
      'Export failed. An external image may not allow downloading. Try removing that image and exporting again.'
    )
  } finally {
    setIsExporting(false)
  }
}


  // ======================================
  // MAIN UI
  // ======================================

  return (
    <div className="app">

      {/* NAVIGATION */}

      <header className="editor-navbar">

        <div className="editor-brand">
          <span>✳</span>
          visionai
        </div>

        <div className="header-caption">
          DESIGN YOUR FUTURE
        </div>

        <div className="header-actions">
          <button
            className="header-templates"
            onClick={() => setShowTemplateGallery(true)}
          >
            <LayoutGrid size={16} />
            Templates
          </button>

          <button
            className="header-download"
            onClick={downloadBoard}
            disabled={
              isExporting ||
              (!images.length && !textItems.length && !stickers.length)
            }
          >
            <Download size={16} />
            {isExporting ? 'Exporting...' : 'Export PNG'}
          </button>
        </div>

      </header>

      {/* TEMPLATE GALLERY OR EDITOR */}

      {showTemplateGallery ? (
        <main className="editor-main">

          <TemplateGallery
            onSelectTemplate={applyTemplate}
            onStartBlank={startBlankBoard}
          />

        </main>
      ) : (

        <main className="editor-main">

          {/* PAGE HEADING */}

          <section className="editor-heading">

            <span className="editor-eyebrow">
              <Sparkles size={13} />
              YOUR CREATIVE SPACE
            </span>

            <h1>
              Create your <span>vision.</span>
            </h1>

            <p>
              Collect your dreams, organize your inspiration
              and visualize the life you want.
            </p>

          </section>

          {/* TOOLBAR */}

          <section className="editor-toolbar">

            <div className="board-name-control">

              <label>YOUR BOARD NAME</label>

              <input
                type="text"
                value={boardName}
                onChange={event =>
                  setBoardName(event.target.value)
                }
                placeholder="Name your vision board"
              />

            </div>

            <div className="layout-control">

              <label>ARRANGEMENT STYLE</label>

              <div className="layout-buttons">

                <button
                  className={
                    layout === 'editorial' ? 'selected' : ''
                  }
                  onClick={() => changeLayout('editorial')}
                >
                  <Images size={15} />
                  Editorial
                </button>

                <button
                  className={
                    layout === 'grid' ? 'selected' : ''
                  }
                  onClick={() => changeLayout('grid')}
                >
                  <LayoutGrid size={15} />
                  Grid
                </button>

                <button
                  className={
                    layout === 'scrapbook' ? 'selected' : ''
                  }
                  onClick={() => changeLayout('scrapbook')}
                >
                  <Heart size={15} />
                  Scrapbook
                </button>

              </div>

            </div>

            <button
              className="upload-main-button"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={16} />
              Add images
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              hidden
              onChange={handleImageUpload}
            />

          </section>

          {/* IMAGE DISCOVERY */}

          <ImageDiscovery onAddImage={addDiscoveredImage} />

          {/* AESTHETIC STICKER LIBRARY */}

          <StickerPanel
            onAddSticker={addSticker}
            selectedSticker={
              stickers.find(s => s.id === selectedSticker) || null
            }
            onRotateSticker={rotateSticker}
            onDuplicateSticker={duplicateSticker}
            onRemoveSticker={removeSticker}
            onShiftStickerOrder={shiftStickerOrder}
            onToggleStickerLayer={toggleStickerLayer}
          />

          {/* EDITORIAL GRID & SCRAPBOOK SETTINGS */}

          <LayoutSettingsPanel
            activeMode={activeStudioMode}
            onChangeMode={handleStudioModeChange}
            editorialSettings={editorialSettings}
            onUpdateEditorial={updateEditorialSettings}
            scrapbookSettings={scrapbookSettings}
            onUpdateScrapbook={updateScrapbookSettings}
            onSelectScrapbookTheme={selectScrapbookTheme}
            onApplyBorderToAll={applyFrameToAll}
            imageCount={images.length}
          />

          {/* BACKGROUND SELECTOR */}

          <section className="background-control">

            <span>
              <Palette size={15} />
              BOARD COLOUR
            </span>

            <div className="color-options">

              {backgrounds.map(item => (
                <button
                  key={item.name}
                  className={`color-option ${
                    background === item.color
                      ? 'color-selected'
                      : ''
                  }`}
                  style={{ backgroundColor: item.color }}
                  title={item.name}
                  aria-label={`Set ${item.name} background`}
                  onClick={() => setBackground(item.color)}
                />
              ))}

            </div>

            <span className="image-total">
              {images.length} / IMAGES ADDED
            </span>

          </section>

          {/* CANVAS SIZE SELECTOR */}

          <div className="canvas-size-control">

            <h3>Canvas Size</h3>

            <div className="canvas-size-options">

              {canvasSizes.map(size => (
                <button
                  key={size.id}
                  className={`canvas-size-option ${
                    canvasSize === size.id ? 'selected' : ''
                  }`}
                  onClick={() => setCanvasSize(size.id)}
                >
                  <span>{size.name}</span>

                  <small>
                    {size.unit
                      ? `${size.width} × ${size.height} ${size.unit}`
                      : `${size.width} × ${size.height} px`}
                  </small>

                </button>
              ))}

            </div>

          </div>

          {/* INDIVIDUAL IMAGE FRAME EFFECTS PANEL */}

          {selectedImage && (
            <ImageFramePanel
              image={images.find(image => image.id === selectedImage)}
              imageIndex={images.findIndex(image => image.id === selectedImage)}
              totalImages={images.length}
              onChangeFrame={changeImageFrameStyle}
              onApplyToAll={applyFrameToAll}
              onMoveImage={moveImageByOffset}
              onMakeHero={makeHeroImage}
              onRemove={removeImage}
              onClose={() => setSelectedImage(null)}
            />
          )}

          {/* TEXT EDITOR + VISION BOARD WORKSPACE */}

          <div className="board-workspace">

            <TextEditor
              textItems={textItems}
              selectedText={selectedText}
              addText={addText}
              updateTextItem={updateTextItem}
              removeText={removeText}
              duplicateText={duplicateText}
              setSelectedText={id => {
                setSelectedText(id)
                setSelectedImage(null)
              }}
            />

            {/* BOARD STATS */}

            <div className="board-stats">

              <div className="stat-item">
                <span className="stat-number">{imageCount}</span>
                <span className="stat-label">Images</span>
              </div>

              <div className="stat-item">
                <span className="stat-number">{stickerCount}</span>
                <span className="stat-label">Stickers</span>
              </div>

              <div className="stat-item">
                <span className="stat-number">{textCount}</span>
                <span className="stat-label">Text</span>
              </div>

              <div className="stat-item">
                <span className="stat-number">{totalItems}</span>
                <span className="stat-label">Total Items</span>
              </div>

            </div>

            {/* VISION BOARD */}

            <section
              ref={boardRef}
              className={`board-canvas ${layout}-layout ${boardFormat}-format ${
                images.length > 0 && isSeamlessCollage ? 'collage-active' : ''
              } ${
                images.length > 0 && boardFormat === 'freeform' ? 'freeform-active' : ''
              } ${
                isScrapbookActive ? `paper-bg-${scrapbookSettings.paper}` : ''
              }`}
              data-texture={selectedTemplate?.texture || 'plain'}
              onClick={() => {
                setSelectedImage(null)
                setSelectedSticker(null)
                setSelectedText(null)
              }}
              style={{
                backgroundColor: isScrapbookActive
                  ? (PAPER_BACKGROUNDS.find(p => p.id === scrapbookSettings.paper)?.color || background)
                  : background,
                aspectRatio: `${selectedCanvasSize.width} / ${selectedCanvasSize.height}`,
                width: '100%',
                maxWidth:
                  selectedCanvasSize.orientation === 'portrait'
                    ? '650px'
                    : '100%',
                margin: '0 auto',
                position: 'relative',
                overflow: 'hidden',
              }}
            >

              {/* STICKERS PLACED BEHIND IMAGES */}
              {renderStickerLayer('back')}

              {images.length === 0 && (
                <div className="canvas-title">
                  <span>MY VISION BOARD</span>
                  <h2>{boardName || 'My Dream Life'}</h2>
                </div>
              )}

              {/* EMPTY STATE */}

              {images.length === 0 && textItems.length === 0 && (
                <div className="canvas-empty">

                  <ImagePlus size={55} strokeWidth={1.2} />

                  <h3>Add your inspiration</h3>

                  <p>
                    Upload images or discover pictures above
                    that represent your dreams and goals.
                  </p>

                  <button
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Upload images ↗
                  </button>

                </div>
              )}

              {/* STYLE 1: OPEN NOTEBOOK */}

              {boardFormat === 'notebook' && images.length > 0 && (
                <div className="notebook-spread notebook-spread-fit">
                  <div className="notebook-page notebook-left">
                    <div className="notebook-page-label">
                      MY INSPIRATION
                    </div>
                    {renderNotebookPage(
                      images.filter((_, idx) => idx % 2 === 0),
                      selectedCanvasSize.width * 0.46,
                      selectedCanvasSize.height * 0.84
                    )}
                  </div>

                  <div className="notebook-spine">
                    <div className="spine-line" />
                  </div>

                  <div className="notebook-page notebook-right">
                    <div className="notebook-page-label">
                      MY DREAMS
                    </div>
                    {renderNotebookPage(
                      images.filter((_, idx) => idx % 2 !== 0),
                      selectedCanvasSize.width * 0.46,
                      selectedCanvasSize.height * 0.84
                    )}
                  </div>
                </div>
              )}

              {/* STYLE 2: SINGLE COLLAGE PAGE */}

              {boardFormat === 'single' && images.length > 0 && renderSeamlessCollage()}

              {/* STYLE 3: CLASSIC GRID COLLAGE */}

              {boardFormat === 'grid' && images.length > 0 && renderSeamlessCollage()}

              {/* STYLE 4: FREEFORM MOOD BOARD */}

              {boardFormat === 'freeform' && images.length > 0 && renderFreeformBoard()}

              {/* STYLE 5: MAGAZINE COLLAGE */}

              {boardFormat === 'magazine' && images.length > 0 && renderSeamlessCollage()}

              {/* STICKERS PLACED OVER IMAGES */}
              {renderStickerLayer('front')}

              {/* TEXT LAYER */}

              <div className="text-layer">

                {textItems.map(item => (
                  <Rnd
                    key={item.id}
                    bounds="parent"
                    size={{
                      width: item.width,
                      height: item.height,
                    }}
                    position={{
                      x: item.x,
                      y: item.y,
                    }}
                    onDragStop={(event, data) => {
                      updateTextItem(item.id, {
                        x: data.x,
                        y: data.y,
                      })
                    }}
                    onResizeStop={(
                      event,
                      direction,
                      ref,
                      delta,
                      position
                    ) => {
                      updateTextItem(item.id, {
                        width: ref.offsetWidth,
                        height: ref.offsetHeight,
                        x: position.x,
                        y: position.y,
                      })
                    }}
                    onClick={() => {
                      setSelectedText(item.id)
                      setSelectedImage(null)
                    }}
                    className={`text-rnd ${
                      selectedText === item.id
                        ? 'selected-text'
                        : ''
                    }`}
                  >

                    <div className="text-element">

                      <textarea
                        value={item.content}
                        onChange={event =>
                          updateTextItem(item.id, {
                            content: event.target.value,
                          })
                        }
                        onClick={() => {
                          setSelectedText(item.id)
                          setSelectedImage(null)
                        }}
                        style={{
                          fontFamily: item.fontFamily,
                          fontSize: `${item.fontSize}px`,
                          color: item.color,
                          fontWeight: item.fontWeight,
                          fontStyle: item.fontStyle,
                          textAlign: item.textAlign || 'left',
                          transform: `rotate(${item.rotation || 0}deg)`,
                        }}
                      />

                      {selectedText === item.id && (
                        <button
                          className="delete-text-button"
                          onClick={event => {
                            event.stopPropagation()
                            removeText(item.id)
                          }}
                          title="Delete text"
                        >
                          ×
                        </button>
                      )}

                    </div>

                  </Rnd>
                ))}

              </div>

            </section>

          </div>

          {/* AI AUTO ARRANGE */}

          <section className="ai-arrange-section">

            <div className="ai-arrange-content">

              <div className="ai-icon">
                <WandSparkles size={24} />
              </div>

              <div>
                <h3>Let VisionAI arrange it.</h3>

                <p>
                  Turn your uploaded and discovered pictures
                  into a beautiful composition automatically.
                </p>
              </div>

            </div>

            <div className="ai-arrange-buttons">

              <button
                className="auto-arrange-button"
                onClick={() => autoArrange()}
                disabled={!images.length}
              >
                <Sparkles size={17} />
                Auto Arrange
              </button>

              <button
                className="regenerate-button"
                onClick={() => autoArrange(layout)}
                disabled={!images.length}
                title="Regenerate arrangement"
              >
                <RefreshCw size={17} />
                Regenerate
              </button>

            </div>

          </section>

          {/* ARRANGEMENT STATUS */}

          {isArranged && images.length > 0 && (
            <div className="success-message">
              <Sparkles size={15} />
              Your pictures have been arranged successfully!
            </div>
          )}

          {/* BOTTOM INFORMATION */}

          <section className="editor-bottom">

            <div>
              <strong>{boardName || 'My Dream Life'}</strong>
              <p>
                {images.length} images · {stickers.length} stickers · {textItems.length} text
              </p>
            </div>

            <div className="editor-bottom-actions">
              <div className="editor-hint">
                <Move size={13} />
                {selectedCanvasSize.name.toUpperCase()}
              </div>

              <button
                className="export-board-button"
                onClick={downloadBoard}
                disabled={
                  isExporting ||
                  (!images.length && !textItems.length && !stickers.length)
                }
              >
                <Download size={17} />
                {isExporting ? 'Exporting...' : 'Export Vision Board'}
              </button>
            </div>

          </section>

          {/* RESET */}

          {(images.length > 0 ||
            stickers.length > 0 ||
            textItems.length > 0) && (

            <button
              className="reset-button"
              onClick={resetBoard}
            >
              <Trash2 size={14} />
              Clear board
            </button>

          )}

        </main>
      )}

      {/* FOOTER */}

      <footer className="editor-footer">
        <span>VISIONAI © 2026</span>
        <span>BUILT FOR THE LIFE YOU IMAGINE ✳</span>
      </footer>

    </div>
  )
}

export default App
