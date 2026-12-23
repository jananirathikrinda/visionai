
import { useState } from 'react'
import './StickerPanel.css'

const stickerCategories = {
  All: ['❤️', '💕', '⭐', '✨', '🌸', '🌷', '🦋', '🎀', '☁️', '🌈', '🌿', '💌', '📌', '💗', '🌙', '☀️'],
  Love: ['❤️', '💕', '💗', '💖', '💘', '💝', '💞'],
  Nature: ['🌸', '🌷', '🌻', '🌿', '🍀', '🌼', '🦋', '🌱'],
  Aesthetic: ['🎀', '☁️', '🌈', '🌙', '☀️', '✨', '⭐', '🕊️'],
  Scrapbook: ['📌', '💌', '📷', '🎟️', '🧸', '🪞', '🩷', '📝'],
}

function StickerPanel({ onAddSticker }) {
  const [activeCategory, setActiveCategory] = useState('All')

  return (
    <section className="sticker-panel">

      <div className="sticker-panel-heading">
        <div>
          <h3>Sticker Collection</h3>
          <p>Choose decorations for your vision board.</p>
        </div>
      </div>

      <div className="sticker-categories">
        {Object.keys(stickerCategories).map(category => (
          <button
            key={category}
            className={activeCategory === category ? 'active-category' : ''}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="sticker-grid">
        {stickerCategories[activeCategory].map((sticker, index) => (
          <button
            key={`${activeCategory}-${index}`}
            className="sticker-option"
            title={`Add ${sticker} sticker`}
            onClick={() => onAddSticker(sticker)}
          >
            {sticker}
          </button>
        ))}
      </div>

    </section>
  )
}

export default StickerPanel
