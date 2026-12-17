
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
import DraggableImage from './components/DraggableImage'
// ======================================
// VISIONAI - SMART AUTO ARRANGE ENGINE
// ======================================

const backgrounds = [
  { name: 'Cream', color: '#F8EEE7' },
  { name: 'Blush', color: '#F3DDE1' },
  { name: 'Pink', color: '#E8BFCB' },
  { name: 'Beige', color: '#EADFD5' },
  { name: 'White', color: '#FFF9F5' },
]

const layoutNames = ['editorial', 'grid', 'scrapbook']

// Smart arrangement algorithm
function arrangeImages(images, style) {
  if (!images.length) return []

  // Find the image with the largest pixel area.
  const sorted = [...images].sort((a, b) => {
    const areaA = (a.width || 1) * (a.height || 1)
    const areaB = (b.width || 1) * (b.height || 1)
    return areaB - areaA
  })

  return sorted.map((image, index) => {
    let colSpan = 1
    let rowSpan = 1
    let rotation = 0

    if (style === 'editorial') {
      // A large hero image followed by supporting images.
      if (index === 0) {
        colSpan = 2
        rowSpan = 2
      } else if (index === 1) {
        colSpan = 2
        rowSpan = 1
      } else if (index % 5 === 0) {
        colSpan = 2
        rowSpan = 1
      }
    }

    if (style === 'grid') {
      colSpan = 1
      rowSpan = 1
      rotation = 0
    }

    if (style === 'scrapbook') {
      const patterns = [
        [2, 2],
        [1, 2],
        [2, 1],
        [1, 1],
        [2, 2],
        [1, 1],
        [2, 1],
        [1, 2],
      ]

      const pattern = patterns[index % patterns.length]

      colSpan = pattern[0]
      rowSpan = pattern[1]

      // Subtle, alternating rotation.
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

function App() {
  const [images, setImages] = useState([])
  const [boardName, setBoardName] = useState('My Dream Life')
  const [layout, setLayout] = useState('editorial')
  const [background, setBackground] = useState('#F8EEE7')
  const [selectedImage, setSelectedImage] = useState(null)
  const [isArranged, setIsArranged] = useState(false)
  const [editorMode, setEditorMode] = useState('auto')

  const fileInputRef = useRef(null)
  const imagesRef = useRef([])

  // Keep the latest images available for cleanup.
  imagesRef.current = images

  // Revoke image URLs when the component is removed.
  useEffect(() => {
    return () => {
      imagesRef.current.forEach((image) => {
        URL.revokeObjectURL(image.url)
      })
    }
  }, [])

  // ======================================
  // IMAGE UPLOAD
  // ======================================

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files || [])

    const validFiles = files.filter((file) =>
      file.type.startsWith('image/')
    )

  const newImages = validFiles.map((file, index) => ({
  id: crypto.randomUUID(),
  url: URL.createObjectURL(file),
  name: file.name,
  width: 1,
  height: 1,

  // Initial position of each image
  x: 35 + ((images.length + index) % 3) * 210,
  y: 110 + Math.floor((images.length + index) / 3) * 190,

  // Initial size of each image
  boxWidth: 190,
  boxHeight: 170,

  colSpan: 1,
  rowSpan: 1,
  rotation: 0,
}))

    setImages((previous) => [...previous, ...newImages])
    setIsArranged(false)

    // Allow selecting the same image again.
    event.target.value = ''
  }

  // Read dimensions of uploaded images.
  const handleImageLoad = (id, event) => {
    const { naturalWidth, naturalHeight } = event.currentTarget

    setImages((previous) =>
      previous.map((image) =>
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

const removeImage = (id) => {
  setImages((previous) => {
    const imageToRemove = previous.find(
      (image) => image.id === id
    )

    if (imageToRemove) {
      URL.revokeObjectURL(imageToRemove.url)
    }

    return previous.filter((image) => image.id !== id)
  })

  setSelectedImage(null)
  setIsArranged(false)
}


// Update image position, size, or rotation
const updateImage = (id, updates) => {
  setImages((previous) =>
    previous.map((image) =>
      image.id === id
        ? { ...image, ...updates }
        : image
    )
  )
}
  // ======================================
  // SMART AUTO ARRANGE
  // ======================================

  const autoArrange = (chosenLayout = layout) => {
    if (!images.length) {
      alert('Please upload some pictures first!')
      return
    }

    setLayout(chosenLayout)

    const arranged = arrangeImages(images, chosenLayout)

    setImages(arranged)
    setSelectedImage(null)
    setIsArranged(true)
  }

  // ======================================
  // CHANGE LAYOUT
  // ======================================

  const changeLayout = (newLayout) => {
    setLayout(newLayout)

    if (images.length > 0) {
      autoArrange(newLayout)
    }
  }

  // ======================================
  // RESET BOARD
  // ======================================

  const resetBoard = () => {
    images.forEach((image) => {
      URL.revokeObjectURL(image.url)
    })

    setImages([])
    setSelectedImage(null)
    setIsArranged(false)
  }

  // ======================================
  // DOWNLOAD BOARD
  // ======================================

  const downloadBoard = async () => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')

    if (!ctx || images.length === 0) return

    const columns = layout === 'grid' ? 3 : 4
    const cellWidth = 300
    const cellHeight = 220
    const gap = 16

    const placements = arrangeImages(images, layout)

    // Create a simple export grid.
    const rows = Math.max(
      1,
      Math.ceil(placements.length / columns)
    )

    canvas.width = columns * cellWidth + (columns + 1) * gap
    canvas.height = rows * cellHeight + (rows + 1) * gap

    ctx.fillStyle = background
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    const loadedImages = await Promise.all(
      placements.map(
        (image) =>
          new Promise((resolve) => {
            const element = new Image()
            element.onload = () => resolve({ image, element })
            element.onerror = () => resolve(null)
            element.src = image.url
          })
      )
    )

    loadedImages.forEach((item, index) => {
      if (!item) return

      const { element } = item
      const col = index % columns
      const row = Math.floor(index / columns)

      const x = gap + col * (cellWidth + gap)
      const y = gap + row * (cellHeight + gap)

      ctx.save()

      if (layout === 'scrapbook') {
        ctx.translate(x + cellWidth / 2, y + cellHeight / 2)
        ctx.rotate((index % 2 === 0 ? -2 : 2) * Math.PI / 180)
        ctx.drawImage(
          element,
          -cellWidth / 2,
          -cellHeight / 2,
          cellWidth,
          cellHeight
        )
      } else {
        ctx.drawImage(element, x, y, cellWidth, cellHeight)
      }

      ctx.restore()
    })

    const link = document.createElement('a')
    link.download = 'VisionAI-Vision-Board.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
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
              onChange={(event) =>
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

        {/* BACKGROUND SELECTOR */}

        <section className="background-control">

          <span>
            <Palette size={15} />
            BOARD COLOUR
          </span>

          <div className="color-options">

            {backgrounds.map((item) => (

              <button
                key={item.name}
                className={`color-option ${
                  background === item.color ? 'color-selected' : ''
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

        {/* VISION BOARD CANVAS */}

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
                Upload images that represent your dreams and goals.
              </p>

              <button
                onClick={() => fileInputRef.current?.click()}
              >
                Upload images ↗
              </button>

            </div>

          )}

          {/* IMAGE COLLECTION */}

          {images.length > 0 && (

            <div className="canvas-images">

              {images.map((image, index) => (

                <div
                  key={image.id}
                  className={`board-image ${
                    selectedImage === image.id ? 'active-image' : ''
                  }`}
                  style={{
                    gridColumn: `span ${image.colSpan || 1}`,
                    gridRow: `span ${image.rowSpan || 1}`,
                    '--tilt': `${image.rotation || 0}deg`,
                  }}
                  onClick={() => setSelectedImage(image.id)}
                >

                  <img
                    src={image.url}
                    alt={image.name}
                    onLoad={(event) =>
                      handleImageLoad(image.id, event)
                    }
                  />

                  <div className="image-controls">

                    <span>0{index + 1}</span>

                    <button
                      onClick={(event) => {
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

        {/* AI ARRANGE CONTROLS */}

        <section className="ai-arrange-section">

          <div className="ai-arrange-content">

            <div className="ai-icon">
              <WandSparkles size={24} />
            </div>

            <div>
              <h3>Let VisionAI arrange it.</h3>
              <p>
                Turn your uploaded pictures into a beautiful
                composition automatically.
              </p>
            </div>

          </div>

          <div className="ai-arrange-buttons">

            <button
              className="auto-arrange-button"
              onClick={() => autoArrange()}
              disabled={images.length === 0}
            >
              <Sparkles size={17} />
              Auto Arrange
            </button>

            <button
              className="regenerate-button"
              onClick={() => autoArrange(layout)}
              disabled={images.length === 0}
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
