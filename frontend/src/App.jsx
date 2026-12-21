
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

import './App.css'
import ImageDiscovery from './components/ImageDiscovery.jsx'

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
// IMAGE URL HELPERS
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
// SMART ARRANGEMENT ENGINE
// ======================================

function arrangeImages(images, style) {
  if (!images.length) return []

  const sorted = [...images].sort((a, b) => {
    const areaA = (a.width || 1) * (a.height || 1)
    const areaB = (b.width || 1) * (b.height || 1)

    return areaB - areaA
  })

  // Each pattern is [column span, row span].
  const editorialPattern = [
    [2, 2],
    [1, 2],
    [1, 1],
    [2, 1],
    [1, 1],
    [1, 1],
    [2, 2],
    [1, 1],
    [1, 2],
    [1, 1],
    [2, 1],
    [1, 1],
  ]

  const scrapbookPattern = [
    [2, 2],
    [1, 2],
    [1, 1],
    [2, 1],
    [1, 1],
    [1, 2],
    [2, 1],
    [1, 1],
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

      rotation = index % 2 === 0 ? -1.5 : 1.5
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
// FIND COLLAGE POSITIONS
// Used by both screen and export
// ======================================

function getGridPlacements(images, columns = 4) {
  const occupied = []
  const placements = []

  const isAvailable = (row, col, rowSpan, colSpan) => {
    for (let r = row; r < row + rowSpan; r++) {
      for (let c = col; c < col + colSpan; c++) {
        if (c >= columns || occupied[r]?.[c]) {
          return false
        }
      }
    }

    return true
  }

  images.forEach(image => {
    const colSpan = Math.min(image.colSpan || 1, columns)
    const rowSpan = image.rowSpan || 1

    let found = false
    let row = 0
    let col = 0

    while (!found) {
      for (let r = 0; r < 1000 && !found; r++) {
        for (let c = 0; c < columns; c++) {
          if (
            isAvailable(r, c, rowSpan, colSpan)
          ) {
            row = r
            col = c
            found = true
            break
          }
        }
      }

      if (!found) break
    }

    if (found) {
      for (let r = row; r < row + rowSpan; r++) {
        if (!occupied[r]) occupied[r] = []

        for (let c = col; c < col + colSpan; c++) {
          occupied[r][c] = true
        }
      }

      placements.push({
        image,
        row,
        col,
        rowSpan,
        colSpan,
      })
    }
  })

  return placements
}

// ======================================
// LOAD IMAGE WITH FALLBACK URLS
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
// DRAW IMAGE USING COVER BEHAVIOUR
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
  const [images, setImages] = useState([])
  const [boardName, setBoardName] = useState('My Dream Life')
  const [layout, setLayout] = useState('editorial')
  const [background, setBackground] = useState('#F8EEE7')
  const [selectedImage, setSelectedImage] = useState(null)
  const [isArranged, setIsArranged] = useState(false)

  const fileInputRef = useRef(null)
  const imagesRef = useRef([])

  imagesRef.current = images

  // ======================================
  // CLEANUP
  // ======================================

  useEffect(() => {
    return () => {
      imagesRef.current.forEach(image => {
        revokeLocalImageUrl(image.url)
      })
    }
  }, [])

  // ======================================
  // ADD DISCOVERED IMAGE
  // ======================================

  const addDiscoveredImage = image => {
    const alreadyAdded = images.some(item =>
      item.sourceUrl &&
      item.sourceUrl === image.sourceUrl
    )

    if (alreadyAdded) {
      return false
    }

    const imageUrls = getImageUrls(image)

    if (!imageUrls.length) {
      return false
    }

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
    const { naturalWidth, naturalHeight } = event.currentTarget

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

  // ======================================
  // CHANGE LAYOUT
  // ======================================

  const changeLayout = newLayout => {
    setLayout(newLayout)

    if (images.length) {
      const arranged = arrangeImages(images, newLayout)

      setImages(arranged)
      setSelectedImage(null)
      setIsArranged(true)
    }
  }

  // ======================================
  // RESET BOARD
  // ======================================

  const resetBoard = () => {
    images.forEach(image => {
      revokeLocalImageUrl(image.url)
    })

    setImages([])
    setSelectedImage(null)
    setIsArranged(false)
  }

  // ======================================
  // EXPORT VISION BOARD
  // ======================================

  const downloadBoard = async () => {
    if (!images.length) return

    const columns = 4
    const cellWidth = 300
    const cellHeight = 220
    const gap = 12
    const padding = 28

    const arranged = arrangeImages(images, layout)

    const placements = getGridPlacements(arranged, columns)

    const totalRows = Math.max(
      1,
      ...placements.map(
        item => item.row + item.rowSpan
      )
    )

    const canvas = document.createElement('canvas')

    canvas.width =
      columns * cellWidth +
      (columns - 1) * gap +
      padding * 2

    canvas.height =
      totalRows * cellHeight +
      Math.max(0, totalRows - 1) * gap +
      padding * 2 +
      110

    const ctx = canvas.getContext('2d')

    if (!ctx) return

    ctx.fillStyle = background
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Board heading
    ctx.fillStyle = '#4A1724'
    ctx.textAlign = 'center'
    ctx.font = 'bold 22px Georgia'

    ctx.fillText(
      boardName || 'My Dream Life',
      canvas.width / 2,
      65
    )

    ctx.font = '12px Arial'
    ctx.fillText(
      'MY VISION BOARD',
      canvas.width / 2,
      88
    )

    const loadedImages = await Promise.all(
      placements.map(async placement => {
        const element = await loadImageForExport(
          placement.image
        )

        return element
          ? { ...placement, element }
          : null
      })
    )

    loadedImages.forEach(item => {
      if (!item) return

      const {
        image,
        element,
        row,
        col,
        rowSpan,
        colSpan,
      } = item

      const x = padding + col * (cellWidth + gap)

      const y =
        110 + padding + row * (cellHeight + gap)

      const width =
        colSpan * cellWidth + (colSpan - 1) * gap

      const height =
        rowSpan * cellHeight + (rowSpan - 1) * gap

      ctx.save()

      if (layout === 'scrapbook') {
        ctx.translate(
          x + width / 2,
          y + height / 2
        )

        ctx.rotate(
          (image.rotation || 0) * Math.PI / 180
        )

        drawCoverImage(
          ctx,
          element,
          -width / 2,
          -height / 2,
          width,
          height
        )
      } else {
        drawCoverImage(
          ctx,
          element,
          x,
          y,
          width,
          height
        )
      }

      ctx.restore()
    })

    try {
      const link = document.createElement('a')

      link.download = 'VisionAI-Vision-Board.png'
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
          onClick={downloadBoard}
          disabled={!images.length}
        >
          <Download size={16} />
          Export
        </button>

      </header>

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
                className={layout === 'editorial' ? 'selected' : ''}
                onClick={() => changeLayout('editorial')}
              >
                <Images size={15} />
                Editorial
              </button>

              <button
                className={layout === 'grid' ? 'selected' : ''}
                onClick={() => changeLayout('grid')}
              >
                <LayoutGrid size={15} />
                Grid
              </button>

              <button
                className={layout === 'scrapbook' ? 'selected' : ''}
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

        <ImageDiscovery
          onAddImage={addDiscoveredImage}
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

        {/* VISION BOARD */}

        <section
          className={`board-canvas ${layout}-layout`}
          style={{ backgroundColor: background }}
        >

          <div className="canvas-title">
            <span>MY VISION BOARD</span>
            <h2>{boardName || 'My Dream Life'}</h2>
          </div>

          {/* EMPTY STATE */}

          {images.length === 0 && (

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

          {/* COLLAGE */}

          {images.length > 0 && (

            <div className="canvas-images">

              {images.map((image, index) => (

                <div
                  key={image.id}
                  className={`board-image ${
                    selectedImage === image.id
                      ? 'active-image'
                      : ''
                  }`}
                  style={{
                    '--tilt': `${image.rotation || 0}deg`,
                    '--col-span': image.colSpan || 1,
                    '--row-span': image.rowSpan || 1,
                  }}
                  onClick={() => setSelectedImage(image.id)}
                >

                  <img
                    src={image.url}
                    alt={image.name || 'VisionAI inspiration'}
                    loading="lazy"
                    onLoad={event =>
                      handleImageLoad(image.id, event)
                    }
                    onError={event => {
                      const img = event.currentTarget
                      const urls = getImageUrls(image)

                      const currentIndex = Number(
                        img.dataset.fallbackIndex || 0
                      )

                      const nextIndex = currentIndex + 1

                      if (nextIndex < urls.length) {
                        img.dataset.fallbackIndex =
                          String(nextIndex)

                        img.src = urls[nextIndex]
                      } else {
                        img.style.display = 'none'

                        img.parentElement.classList.add(
                          'image-load-failed'
                        )

                        console.error(
                          'Could not load image:',
                          image.name
                        )
                      }
                    }}
                  />

                  <div className="image-controls">

                    <span>
                      {String(index + 1).padStart(2, '0')}
                    </span>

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

              ))}

            </div>

          )}

        </section>

        {/* AUTO ARRANGE */}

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
              {images.length} inspiration images
            </p>
          </div>

          <div className="editor-hint">
            <Move size={13} />
            CHOOSE A STYLE AND LET VISIONAI DESIGN YOUR BOARD
          </div>

        </section>

        {/* RESET */}

        {images.length > 0 && (

          <button
            className="reset-button"
            onClick={resetBoard}
          >
            <Trash2 size={14} />
            Clear all images
          </button>

        )}

      </main>

      {/* FOOTER */}

      <footer className="editor-footer">

        <span>VISIONAI © 2026</span>

        <span>BUILT FOR THE LIFE YOU IMAGINE ✳</span>

      </footer>

    </div>
  )
}

export default App
