
import React from 'react'
import {
  Type,
  Heading,
  AlignLeft,
  Plus,
  Trash2,
  Copy,
} from 'lucide-react'

const TextEditor = ({
  textItems,
  selectedText,
  addText,
  updateTextItem,
  removeText,
  duplicateText,
  setSelectedText,
}) => {
  const selectedItem = textItems.find(
    item => item.id === selectedText
  )

  const fonts = [
    'Playfair Display',
    'DM Sans',
    'Caveat',
    'Dancing Script',
    'Georgia',
    'Arial',
    'Courier New',
  ]

  const addPresetText = (content, fontSize) => {
    addText()

    // The newly created text will use the default settings.
    // We will connect preset content in the next implementation step.
  }

  return (
    <aside className="text-editor-panel">
      <div className="text-editor-header">
        <div className="text-editor-heading">
          <div className="text-editor-icon">
            <Type size={20} />
          </div>
          <div>
            <h3>Text Editor</h3>
            <p>Make your dreams visible</p>
          </div>
        </div>

        <div className="text-add-buttons">
          <button
            type="button"
            onClick={() => addPresetText('Your Heading', 36)}
          >
            <Heading size={16} />
            <span>Add a heading</span>
          </button>

          <button
            type="button"
            onClick={() => addPresetText('Your subheading', 26)}
          >
            <Type size={16} />
            <span>Add a subheading</span>
          </button>

          <button
            type="button"
            onClick={() => addPresetText('Write something...', 18)}
          >
            <AlignLeft size={16} />
            <span>Add body text</span>
          </button>
        </div>
      </div>

      {selectedItem ? (
        <div className="text-settings">
          <div className="text-settings-header">
            <h4>Edit selected text</h4>

            <div className="text-action-buttons">
              <button
                type="button"
                className="text-action-btn"
                onClick={() => duplicateText(selectedItem.id)}
              >
                <Copy size={14} />
                <span>Duplicate</span>
              </button>

              <button
                type="button"
                className="text-action-btn text-delete-btn"
                onClick={() => removeText(selectedItem.id)}
              >
                <Trash2 size={14} />
                <span>Delete</span>
              </button>
            </div>
          </div>

          <div className="text-controls-grid">
            <div className="text-field text-field-content">
              <label htmlFor="text-content-input">Text content</label>
              <textarea
                id="text-content-input"
                rows={1}
                placeholder="Write your text..."
                value={selectedItem.content}
                onChange={event =>
                  updateTextItem(selectedItem.id, {
                    content: event.target.value,
                  })
                }
              />
            </div>

            <div className="text-field">
              <label htmlFor="text-font-family">Font family</label>
              <select
                id="text-font-family"
                value={selectedItem.fontFamily}
                onChange={event =>
                  updateTextItem(selectedItem.id, {
                    fontFamily: event.target.value,
                  })
                }
              >
                {fonts.map(font => (
                  <option key={font} value={font}>
                    {font}
                  </option>
                ))}
              </select>
            </div>

            <div className="text-field text-field-size">
              <div className="text-field-label-row">
                <label htmlFor="text-font-size">Font size</label>
                <span className="text-size-badge">
                  {selectedItem.fontSize}px
                </span>
              </div>
              <div className="text-range-wrapper">
                <input
                  id="text-font-size"
                  type="range"
                  min="10"
                  max="80"
                  value={selectedItem.fontSize}
                  onChange={event =>
                    updateTextItem(selectedItem.id, {
                      fontSize: Number(event.target.value),
                    })
                  }
                />
              </div>
            </div>

            <div className="text-field text-field-color">
              <span className="text-field-label">Text colour</span>
              <label className="text-color-picker" htmlFor="text-color-input">
                <input
                  id="text-color-input"
                  type="color"
                  value={selectedItem.color}
                  onChange={event =>
                    updateTextItem(selectedItem.id, {
                      color: event.target.value,
                    })
                  }
                />
                <span className="text-color-value">
                  {selectedItem.color.toUpperCase()}
                </span>
              </label>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-editor-empty">
          <Type size={20} />
          <p>Select text on your board to edit its style.</p>
        </div>
      )}
    </aside>
  )
}

export default TextEditor
