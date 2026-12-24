import { useState } from 'react'
import {
  Sparkles,
  RotateCcw,
  RotateCw,
  Copy,
  Trash2,
  ArrowUp,
  ArrowDown,
  Layers,
} from 'lucide-react'

import {
  STICKER_CATEGORIES,
  getStickersByCategory,
  stickerSvgToDataUrl,
} from '../utils/stickerAssets.jsx'

import './StickerPanel.css'

function StickerPanel({
  onAddSticker,
  selectedSticker,
  onRotateSticker,
  onDuplicateSticker,
  onRemoveSticker,
  onShiftStickerOrder,
  onToggleStickerLayer,
}) {
  const [activeCategory, setActiveCategory] = useState('All')
  const visibleStickers = getStickersByCategory(activeCategory)

  return (
    <section className="sticker-panel">
      <div className="sticker-panel-heading">
        <div>
          <span className="sticker-eyebrow">
            <Sparkles size={12} />
            HANDCRAFTED DECORATIONS
          </span>
          <h3>Aesthetic Sticker Library</h3>
          <p>
            Transparent botanicals, stamps, washi tape, bows &amp; paper scraps.
            Click to add, then drag, resize, rotate or layer behind photos.
          </p>
        </div>
      </div>

      {selectedSticker && (
        <div className="selected-sticker-toolbar">
          <div className="selected-sticker-info">
            {selectedSticker.svg ? (
              <img
                src={stickerSvgToDataUrl(selectedSticker.svg)}
                alt={selectedSticker.name || 'Sticker'}
              />
            ) : (
              <span>{selectedSticker.emoji}</span>
            )}
            <div>
              <strong>{selectedSticker.name || 'Selected Sticker'}</strong>
              <small>
                {selectedSticker.layer === 'back'
                  ? 'Placed behind images'
                  : 'Placed over images'}
                {' · '}
                {Math.round(selectedSticker.rotation || 0)}°
              </small>
            </div>
          </div>

          <div className="selected-sticker-actions">
            <button
              type="button"
              onClick={() => onRotateSticker(selectedSticker.id, -15)}
              title="Rotate left"
            >
              <RotateCcw size={14} />
            </button>
            <button
              type="button"
              onClick={() => onRotateSticker(selectedSticker.id, 15)}
              title="Rotate right"
            >
              <RotateCw size={14} />
            </button>
            <button
              type="button"
              onClick={() => onShiftStickerOrder(selectedSticker.id, -1)}
              title="Send backward"
            >
              <ArrowDown size={14} />
            </button>
            <button
              type="button"
              onClick={() => onShiftStickerOrder(selectedSticker.id, 1)}
              title="Bring forward"
            >
              <ArrowUp size={14} />
            </button>
            <button
              type="button"
              className={`sticker-layer-toggle ${
                selectedSticker.layer === 'back' ? 'active' : ''
              }`}
              onClick={() => onToggleStickerLayer(selectedSticker.id)}
              title="Switch between over and behind images"
            >
              <Layers size={14} />
              {selectedSticker.layer === 'back' ? 'Bring Over' : 'Send Behind'}
            </button>
            <button
              type="button"
              onClick={() => onDuplicateSticker(selectedSticker.id)}
              title="Duplicate sticker"
            >
              <Copy size={14} />
            </button>
            <button
              type="button"
              className="sticker-delete-btn"
              onClick={() => onRemoveSticker(selectedSticker.id)}
              title="Delete sticker"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      )}

      <div className="sticker-categories">
        {STICKER_CATEGORIES.map(category => (
          <button
            key={category}
            type="button"
            className={activeCategory === category ? 'active-category' : ''}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="sticker-grid">
        {visibleStickers.map(sticker => (
          <button
            key={sticker.id}
            type="button"
            className="sticker-option"
            title={`Add ${sticker.name}`}
            onClick={() => onAddSticker(sticker)}
          >
            <img
              src={stickerSvgToDataUrl(sticker.svg)}
              alt={sticker.name}
              loading="lazy"
            />
            <span>{sticker.name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default StickerPanel
