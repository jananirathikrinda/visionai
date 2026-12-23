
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

      <div className="text-editor-heading">
        <Type size={20} />
        <div>
          <h3>Text Editor</h3>
          <p>Make your dreams visible</p>
        </div>
      </div>

      <div className="text-add-buttons">

        <button onClick={() => addPresetText('Your Heading', 36)}>
          <Heading size={17} />
          Add a heading
        </button>

        <button onClick={() => addPresetText('Your subheading', 26)}>
          <Type size={17} />
          Add a subheading
        </button>

        <button onClick={() => addPresetText('Write something...', 18)}>
          <AlignLeft size={17} />
          Add body text
        </button>

      </div>

      {selectedItem ? (
        <div className="text-settings">

          <h4>Edit selected text</h4>

          <label>Text content</label>
          <textarea
            value={selectedItem.content}
            onChange={event =>
              updateTextItem(selectedItem.id, {
                content: event.target.value,
              })
            }
          />

          <label>Font family</label>
          <select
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

          <label>
            Font size: {selectedItem.fontSize}px
          </label>
          <input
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

          <label>Text colour</label>
          <input
            type="color"
            value={selectedItem.color}
            onChange={event =>
              updateTextItem(selectedItem.id, {
                color: event.target.value,
              })
            }
          />

          <div className="text-action-buttons">
            <button onClick={() => duplicateText(selectedItem.id)}>
              <Copy size={15} /> Duplicate
            </button>

            <button onClick={() => removeText(selectedItem.id)}>
              <Trash2 size={15} /> Delete
            </button>
          </div>

        </div>
      ) : (
        <div className="text-editor-empty">
          <Type size={30} />
          <p>Select text on your board to edit its style.</p>
        </div>
      )}

    </aside>
  )
}

export default TextEditor
