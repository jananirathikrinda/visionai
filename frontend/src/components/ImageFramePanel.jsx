import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Trash2,
  X,
  Star,
} from 'lucide-react'

import { FRAME_STYLES } from '../utils/layoutEngine'
import './ImageFramePanel.css'

function ImageFramePanel({
  image,
  imageIndex,
  totalImages,
  onChangeFrame,
  onApplyToAll,
  onMoveImage,
  onMakeHero,
  onRemove,
  onClose,
}) {
  if (!image) return null

  const activeFrame = image.frameStyle || 'auto'

  return (
    <section className="image-frame-panel">
      <div className="image-frame-header">
        <div className="image-frame-title">
          <img
            src={image.url}
            alt={image.name || 'Selected'}
            className="selected-image-thumb"
          />
          <div>
            <span className="frame-eyebrow">SELECTED IMAGE #{imageIndex + 1}</span>
            <h3>Customize Frame & Style</h3>
            <p>Click a frame below to apply it to this photo only.</p>
          </div>
        </div>

        <div className="image-frame-actions">
          <button
            type="button"
            className="frame-tool-btn"
            disabled={imageIndex <= 0}
            onClick={() => onMoveImage(image.id, -1)}
            title="Move earlier"
          >
            <ArrowLeft size={14} />
          </button>

          <button
            type="button"
            className="frame-tool-btn"
            disabled={imageIndex >= totalImages - 1}
            onClick={() => onMoveImage(image.id, 1)}
            title="Move later"
          >
            <ArrowRight size={14} />
          </button>

          {imageIndex > 0 && (
            <button
              type="button"
              className="frame-tool-btn text-btn"
              onClick={() => onMakeHero(image.id)}
              title="Move to first (Hero) position"
            >
              <Star size={13} />
              Hero
            </button>
          )}

          <button
            type="button"
            className="frame-tool-btn text-btn"
            onClick={() => onApplyToAll(activeFrame === 'auto' ? 'normal' : activeFrame)}
            title="Apply this frame to every image"
          >
            <Sparkles size={13} />
            Apply to all
          </button>

          <button
            type="button"
            className="frame-tool-btn danger"
            onClick={() => onRemove(image.id)}
            title="Remove image"
          >
            <Trash2 size={14} />
          </button>

          <button
            type="button"
            className="frame-tool-btn"
            onClick={onClose}
            title="Close"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      <div className="frame-style-grid">
        {FRAME_STYLES.map(frame => {
          const isSelected = activeFrame === frame.id
          return (
            <button
              key={frame.id}
              type="button"
              className={`frame-effect-card ${isSelected ? 'active' : ''}`}
              onClick={() => onChangeFrame(image.id, frame.id)}
            >
              <div className={`frame-mini-wrap frame-demo-${frame.id}`}>
                <img src={image.url} alt={frame.name} />
              </div>
              <span className="frame-effect-name">{frame.name}</span>
              <small className="frame-effect-desc">{frame.description}</small>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default ImageFramePanel
