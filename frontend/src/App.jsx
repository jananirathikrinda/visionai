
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
import StickerPanel from './components/StickerPanel.jsx'
import TemplateGallery from './components/TemplateGallery.jsx'
import TextEditor from './components/TextEditor.jsx'
import './components/TextEditor.css'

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
      rotation = index % 2 === 0 ? -2 : 2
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
  const [isArranged, setIsArranged] = useState(false)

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
  // STICKER FUNCTIONS
  // ======================================

  const addSticker = emoji => {
    const newSticker = {
      id: crypto.randomUUID(),
      emoji,
      x: 80 + stickers.length * 15,
      y: 150 + stickers.length * 15,
      width: 65,
      height: 65,
      rotation: 0,
    }

    setStickers(previous => [...previous, newSticker])
  }

  const removeSticker = id => {
    setStickers(previous =>
      previous.filter(sticker => sticker.id !== id)
    )
  }

  const duplicateSticker = id => {
    const original = stickers.find(
      sticker => sticker.id === id
    )

    if (!original) return

    setStickers(previous => [
      ...previous,
      {
        ...original,
        id: crypto.randomUUID(),
        x: original.x + 25,
        y: original.y + 25,
      },
    ])
  }

  const rotateSticker = id => {
    setStickers(previous =>
      previous.map(sticker =>
        sticker.id === id
          ? {
              ...sticker,
              rotation: sticker.rotation + 15,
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

      frameStyle: 'normal',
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

        frameStyle: 'normal',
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
  // CHANGE INDIVIDUAL IMAGE STYLE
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

  // ======================================
  // AUTO ARRANGE
  // ======================================

  const autoArrange = (chosenLayout = layout) => {
    if (!images.length) {
      alert('Please add some pictures first!')
      return
    }

    const arranged = arrangeImages(images, chosenLayout)

    setLayout(chosenLayout)
    setImages(arranged)
    setSelectedImage(null)
    setIsArranged(true)
  }

  const changeLayout = newLayout => {
    setLayout(newLayout)

    if (images.length) {
      setImages(arrangeImages(images, newLayout))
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

  // ======================================
  // EXPORT VISION BOARD
  // ======================================

  
const downloadBoard = async () => {
  if (!images.length && !textItems.length && !stickers.length) {
    alert('Please add something to your board first!')
    return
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

  if (!ctx) return

  // Find the visible board to scale text and stickers correctly
  const boardElement = document.querySelector('.board-canvas')
  const boardRect = boardElement?.getBoundingClientRect()

  const scaleX = boardRect?.width
    ? exportWidth / boardRect.width
    : 1

  const scaleY = boardRect?.height
    ? exportHeight / boardRect.height
    : 1

  // Background
  ctx.fillStyle = background
  ctx.fillRect(0, 0, exportWidth, exportHeight)

  // Title
  const titleSize = Math.max(24, exportWidth * 0.025)

  ctx.fillStyle = '#4A1724'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `bold ${titleSize}px Georgia`

  ctx.fillText(
    boardName || 'My Dream Life',
    exportWidth / 2,
    exportHeight * 0.045
  )

  ctx.font = `${Math.max(12, exportWidth * 0.012)}px Arial`

  ctx.fillText(
    'MY VISION BOARD',
    exportWidth / 2,
    exportHeight * 0.075
  )

  // Responsive image arrangement
  const arranged = arrangeImages(images, layout)

  const columns = selectedCanvasSize.orientation === 'portrait' ? 2 : 4

  const rows = Math.max(1, Math.ceil(arranged.length / columns))

  const padding = exportWidth * 0.025
  const gap = exportWidth * 0.01
  const contentTop = exportHeight * 0.11

  const availableWidth = exportWidth - padding * 2
  const availableHeight = exportHeight - contentTop - padding

  const cellWidth =
    (availableWidth - gap * (columns - 1)) / columns

  const cellHeight =
    (availableHeight - gap * (rows - 1)) / rows

  // Load images
  const loadedImages = await Promise.all(
    arranged.map(async (image, index) => {
      const element = await loadImageForExport(image)

      return element
        ? { image, element, index }
        : null
    })
  )

  // Draw images
  loadedImages.forEach(item => {
    if (!item) return

    const { image, element, index } = item

    const col = index % columns
    const row = Math.floor(index / columns)

    const x = padding + col * (cellWidth + gap)
    const y = contentTop + row * (cellHeight + gap)

    ctx.save()

    if (
      boardFormat === 'single' ||
      boardFormat === 'notebook'
    ) {
      ctx.translate(
        x + cellWidth / 2,
        y + cellHeight / 2
      )

      ctx.rotate(
        (image.rotation || 0) * Math.PI / 180
      )

      drawCoverImage(
        ctx,
        element,
        -cellWidth / 2,
        -cellHeight / 2,
        cellWidth,
        cellHeight
      )
    } else {
      drawCoverImage(
        ctx,
        element,
        x,
        y,
        cellWidth,
        cellHeight
      )
    }

    ctx.restore()
  })

  // Draw text items
  textItems.forEach(item => {
    ctx.save()

    const fontSize = (item.fontSize || 20) * scaleY

    ctx.font = `${item.fontStyle || 'normal'} ${
      item.fontWeight || 'normal'
    } ${fontSize}px "${item.fontFamily || 'Arial'}"`

    ctx.fillStyle = item.color || '#4A1724'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'top'

    const textLines = (item.content || '').split('\n')

    textLines.forEach((line, index) => {
      ctx.fillText(
        line,
        item.x * scaleX,
        item.y * scaleY + index * fontSize * 1.3
      )
    })

    ctx.restore()
  })

  // Draw stickers
  stickers.forEach(sticker => {
    ctx.save()

    const stickerWidth = sticker.width * scaleX
    const stickerHeight = sticker.height * scaleY

    ctx.translate(
      sticker.x * scaleX + stickerWidth / 2,
      sticker.y * scaleY + stickerHeight / 2
    )

    ctx.rotate(
      (sticker.rotation || 0) * Math.PI / 180
    )

    ctx.font = `${stickerHeight * 0.75}px Arial`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    ctx.fillText(sticker.emoji, 0, 0)

    ctx.restore()
  })

  // Download
  try {
    const link = document.createElement('a')

    link.download = `VisionAI-${canvasSize}-Vision-Board.png`
    link.href = canvas.toDataURL('image/png')

    link.click()
  } catch (error) {
    console.error('Export error:', error)

    alert(
      'Export failed. An external image may not allow downloading. Try removing that image and exporting again.'
    )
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

        <button
          className="header-download"
          onClick={() => setShowTemplateGallery(true)}
        >
          <LayoutGrid size={16} />
          Templates
        </button>

        <button
          className="header-download"
          onClick={downloadBoard}
          disabled={!images.length && !textItems.length && !stickers.length}
        >
          <Download size={16} />
          Export
        </button>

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

          {/* STICKER PANEL */}

          <StickerPanel onAddSticker={addSticker} />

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

          {/* INDIVIDUAL IMAGE STYLE SELECTOR */}

          {selectedImage && (
            <section className="image-style-panel">

              <div className="image-style-heading">
                <h3>Customise selected picture</h3>
                <p>Choose a frame style for this picture only.</p>
              </div>

              <div className="image-style-options">

                <button
                  className={
                    images.find(image => image.id === selectedImage)?.frameStyle === 'normal'
                      ? 'image-style-button active'
                      : 'image-style-button'
                  }
                  onClick={() =>
                    changeImageFrameStyle(selectedImage, 'normal')
                  }
                >
                  <span className="style-preview normal-preview">
                    <span />
                  </span>
                  Normal
                </button>

                <button
                  className={
                    images.find(image => image.id === selectedImage)?.frameStyle === 'polaroid'
                      ? 'image-style-button active'
                      : 'image-style-button'
                  }
                  onClick={() =>
                    changeImageFrameStyle(selectedImage, 'polaroid')
                  }
                >
                  <span className="style-preview polaroid-preview">
                    <span />
                  </span>
                  Polaroid
                </button>

                <button
                  className={
                    images.find(image => image.id === selectedImage)?.frameStyle === 'torn'
                      ? 'image-style-button active'
                      : 'image-style-button'
                  }
                  onClick={() =>
                    changeImageFrameStyle(selectedImage, 'torn')
                  }
                >
                  <span className="style-preview torn-preview">
                    <span />
                  </span>
                  Torn Paper
                </button>

              </div>

            </section>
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

            {/* VISION BOARD */}

            <section
              className={`board-canvas ${layout}-layout ${boardFormat}-format`}
              data-texture={selectedTemplate?.texture || 'plain'}
              style={{
                backgroundColor: background,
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

              <div className="canvas-title">
                <span>MY VISION BOARD</span>
                <h2>{boardName || 'My Dream Life'}</h2>
              </div>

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

              {boardFormat === 'notebook' && (
                <div className="notebook-spread">

                  <div className="notebook-page notebook-left">

                    <div className="notebook-page-label">
                      MY INSPIRATION
                    </div>

                    <div className="canvas-images">
                      {images
                        .filter((image, index) => index % 2 === 0)
                        .map(image =>
                          renderImageCard(
                            image,
                            images.indexOf(image)
                          )
                        )}
                    </div>

                  </div>

                  <div className="notebook-spine">
                    <div className="spine-line" />
                  </div>

                  <div className="notebook-page notebook-right">

                    <div className="notebook-page-label">
                      MY DREAMS
                    </div>

                    <div className="canvas-images">
                      {images
                        .filter((image, index) => index % 2 !== 0)
                        .map(image =>
                          renderImageCard(
                            image,
                            images.indexOf(image)
                          )
                        )}
                    </div>

                  </div>

                </div>
              )}

              {/* STYLE 2: SINGLE SCRAPBOOK PAGE */}

              {boardFormat === 'single' && (
                <div className="single-scrapbook-page">

                  <div className="scrapbook-page-heading">
                    <span>MY LITTLE COLLECTION OF DREAMS</span>
                    <div className="scrapbook-heading-line" />
                  </div>

                  <div className="canvas-images">
                    {images.map(renderImageCard)}
                  </div>

                  {images.length === 0 && (
                    <p className="scrapbook-empty-message">
                      Your dreams deserve a place here.
                    </p>
                  )}

                </div>
              )}

              {/* STYLE 3: CLASSIC GRID */}

              {boardFormat === 'grid' && (
                <div className="classic-grid-page">

                  <div className="canvas-images">
                    {images.map(renderImageCard)}
                  </div>

                </div>
              )}

              {/* STYLE 4: FREEFORM MOOD BOARD */}

              {boardFormat === 'freeform' && (
                <div className="freeform-page">

                  <div className="canvas-images">

                    {images.map((image, index) => (
                      <Rnd
                        key={image.id}
                        default={{
                          x: (index % 3) * 160,
                          y: Math.floor(index / 3) * 160,
                          width: 145,
                          height: 145,
                        }}
                        bounds="parent"
                        enableResizing
                        className="freeform-image-rnd"
                      >
                        {renderImageCard(image, index)}
                      </Rnd>
                    ))}

                  </div>

                </div>
              )}

              {/* STYLE 5: MAGAZINE COLLAGE */}

              {boardFormat === 'magazine' && (
                <div className="magazine-page">

                  <div className="magazine-heading">
                    <span>THE VISION EDIT</span>
                    <h2>{boardName || 'My Dream Life'}</h2>
                    <p>YOUR FUTURE, YOUR STORY.</p>
                  </div>

                  <div className="canvas-images">
                    {images.map(renderImageCard)}
                  </div>

                </div>
              )}

              {/* STICKER LAYER */}

              <div className="sticker-layer">

                {stickers.map(sticker => (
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
                    className="sticker-rnd"
                  >

                    <div
                      className="sticker-content"
                      style={{
                        transform: `rotate(${sticker.rotation}deg)`,
                      }}
                    >
                      <span className="sticker-emoji">
                        {sticker.emoji}
                      </span>
                    </div>

                    <div className="sticker-actions">

                      <button
                        onClick={() => rotateSticker(sticker.id)}
                        title="Rotate"
                      >
                        ↻
                      </button>

                      <button
                        onClick={() => duplicateSticker(sticker.id)}
                        title="Duplicate"
                      >
                        +
                      </button>

                      <button
                        onClick={() => removeSticker(sticker.id)}
                        title="Delete"
                      >
                        ×
                      </button>

                    </div>

                  </Rnd>
                ))}

              </div>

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
              <p>{images.length} inspiration images</p>
            </div>

            <div className="editor-hint">
              <Move size={13} />
              CHOOSE A STYLE AND LET VISIONAI DESIGN YOUR BOARD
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
