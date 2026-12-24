import { useState } from 'react'
import {
  LayoutGrid,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Columns2,
  Columns3,
  Columns4,
  Layers,
  Check,
  WandSparkles,
} from 'lucide-react'

import {
  FRAME_STYLES,
  PAPER_BACKGROUNDS,
  SCRAPBOOK_THEMES,
} from '../utils/layoutEngine'

import './LayoutSettingsPanel.css'

function LayoutSettingsPanel({
  activeMode,
  onChangeMode,
  editorialSettings,
  onUpdateEditorial,
  scrapbookSettings,
  onUpdateScrapbook,
  onSelectScrapbookTheme,
  onApplyBorderToAll,
  imageCount,
}) {
  const [expanded, setExpanded] = useState(true)
  const isScrapbook = activeMode === 'scrapbook'

  const arrangements = [
    { id: 'masonry', label: 'Masonry', desc: 'Pinterest flow' },
    { id: 'symmetric', label: 'Symmetric', desc: 'Balanced rows' },
    { id: 'asymmetric', label: 'Magazine', desc: 'Hero + grid' },
  ]

  const columnOptions = [
    { id: 'auto', label: 'Auto', icon: Sparkles },
    { id: 2, label: '2 Col', icon: Columns2 },
    { id: 3, label: '3 Col', icon: Columns3 },
    { id: 4, label: '4 Col', icon: Columns4 },
  ]

  const proportionOptions = [
    { id: 'mixed', label: 'Mixed' },
    { id: 'square', label: 'Square' },
    { id: 'portrait', label: 'Portrait' },
    { id: 'landscape', label: 'Landscape' },
  ]

  const sizePresets = [
    { id: 'balanced', label: 'Balanced' },
    { id: 'hero', label: 'Hero Lead' },
    { id: 'compact', label: 'Compact' },
  ]

  const borderChoices = [
    { id: 'normal', label: 'Clean' },
    { id: 'rounded', label: 'Rounded' },
    { id: 'magazine', label: 'Editorial' },
    { id: 'polaroid', label: 'Polaroid' },
    { id: 'vintage', label: 'Vintage' },
  ]

  return (
    <section className="layout-settings-panel">
      <div className="layout-settings-header">
        <div className="layout-settings-title">
          <div className="layout-settings-icon">
            {isScrapbook ? <Layers size={19} /> : <LayoutGrid size={19} />}
          </div>
          <div>
            <h3>
              {isScrapbook ? 'Scrapbook Studio' : 'Editorial Grid Studio'}
            </h3>
            <p>
              {isScrapbook
                ? 'Choose a handmade theme, paper texture, rotation and layered overlap.'
                : 'Tune columns, magazine arrangements, image proportions and tight spacing.'}
            </p>
          </div>
        </div>

        <div className="layout-settings-right">
          <div className="layout-mode-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={!isScrapbook}
              className={!isScrapbook ? 'active' : ''}
              onClick={() => {
                onChangeMode('editorial')
                setExpanded(true)
              }}
            >
              <LayoutGrid size={14} />
              Editorial Grid
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isScrapbook}
              className={isScrapbook ? 'active' : ''}
              onClick={() => {
                onChangeMode('scrapbook')
                setExpanded(true)
              }}
            >
              <Sparkles size={14} />
              Scrapbook
            </button>
          </div>

          <button
            type="button"
            className="layout-collapse-btn"
            onClick={() => setExpanded(prev => !prev)}
            aria-label={expanded ? 'Collapse settings' : 'Expand settings'}
          >
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {expanded && !isScrapbook && (
        <div className="layout-settings-body">
          <div className="settings-grid-row">
            <div className="setting-group">
              <span className="setting-label">Arrangement</span>
              <div className="setting-pills">
                {arrangements.map(item => (
                  <button
                    key={item.id}
                    type="button"
                    className={`setting-pill ${
                      editorialSettings.arrangement === item.id ? 'active' : ''
                    }`}
                    onClick={() =>
                      onUpdateEditorial({ arrangement: item.id })
                    }
                  >
                    <strong>{item.label}</strong>
                    <small>{item.desc}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="setting-group">
              <span className="setting-label">Columns</span>
              <div className="setting-chips">
                {columnOptions.map(col => {
                  const Icon = col.icon
                  return (
                    <button
                      key={col.id}
                      type="button"
                      className={`setting-chip ${
                        editorialSettings.columns === col.id ? 'active' : ''
                      }`}
                      onClick={() =>
                        onUpdateEditorial({ columns: col.id })
                      }
                    >
                      <Icon size={13} />
                      {col.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="settings-grid-row">
            <div className="setting-group">
              <span className="setting-label">Image Proportions</span>
              <div className="setting-chips">
                {proportionOptions.map(prop => (
                  <button
                    key={prop.id}
                    type="button"
                    className={`setting-chip ${
                      editorialSettings.proportions === prop.id ? 'active' : ''
                    }`}
                    onClick={() =>
                      onUpdateEditorial({ proportions: prop.id })
                    }
                  >
                    {prop.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="setting-group">
              <span className="setting-label">Image Scale</span>
              <div className="setting-chips">
                {sizePresets.map(preset => (
                  <button
                    key={preset.id}
                    type="button"
                    className={`setting-chip ${
                      editorialSettings.sizePreset === preset.id ? 'active' : ''
                    }`}
                    onClick={() =>
                      onUpdateEditorial({ sizePreset: preset.id })
                    }
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="settings-grid-row settings-sliders-row">
            <div className="setting-group">
              <div className="setting-label-row">
                <label htmlFor="editorial-spacing">Image Spacing</label>
                <span className="setting-value">
                  {editorialSettings.spacing}px
                </span>
              </div>
              <input
                id="editorial-spacing"
                type="range"
                min="0"
                max="24"
                value={editorialSettings.spacing}
                onChange={e =>
                  onUpdateEditorial({ spacing: Number(e.target.value) })
                }
              />
            </div>

            <div className="setting-group">
              <div className="setting-label-row">
                <label htmlFor="editorial-margin">Outer Margin</label>
                <span className="setting-value">
                  {editorialSettings.margin}px
                </span>
              </div>
              <input
                id="editorial-margin"
                type="range"
                min="0"
                max="32"
                value={editorialSettings.margin}
                onChange={e =>
                  onUpdateEditorial({ margin: Number(e.target.value) })
                }
              />
            </div>

            <div className="setting-group">
              <div className="setting-label-row">
                <span className="setting-label">Default Border</span>
                {imageCount > 0 && (
                  <button
                    type="button"
                    className="apply-all-link"
                    onClick={() =>
                      onApplyBorderToAll(editorialSettings.borderStyle)
                    }
                  >
                    <WandSparkles size={11} />
                    Apply to all
                  </button>
                )}
              </div>
              <div className="setting-chips">
                {borderChoices.map(choice => (
                  <button
                    key={choice.id}
                    type="button"
                    className={`setting-chip compact ${
                      editorialSettings.borderStyle === choice.id ? 'active' : ''
                    }`}
                    onClick={() =>
                      onUpdateEditorial({ borderStyle: choice.id })
                    }
                  >
                    {choice.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="layout-settings-hint">
            Tip: Drag and drop any image onto another image on the board to reorder it.
          </p>
        </div>
      )}

      {expanded && isScrapbook && (
        <div className="layout-settings-body">
          <div className="setting-group">
            <span className="setting-label">Scrapbook Theme</span>
            <div className="scrapbook-theme-grid">
              {SCRAPBOOK_THEMES.map(theme => {
                const isActive = scrapbookSettings.theme === theme.id
                return (
                  <button
                    key={theme.id}
                    type="button"
                    className={`theme-preset-card theme-card-${theme.id} ${
                      isActive ? 'active' : ''
                    }`}
                    onClick={() => onSelectScrapbookTheme(theme)}
                  >
                    <div className="theme-mini-preview">
                      <span className="mini-card mc-1" />
                      <span className="mini-card mc-2" />
                      <span className="mini-card mc-3" />
                    </div>
                    <div className="theme-card-meta">
                      <strong>{theme.name}</strong>
                      <small>{theme.description}</small>
                    </div>
                    {isActive && (
                      <span className="theme-check">
                        <Check size={12} />
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="settings-grid-row">
            <div className="setting-group">
              <span className="setting-label">Paper Background</span>
              <div className="paper-swatch-row">
                {PAPER_BACKGROUNDS.map(paper => (
                  <button
                    key={paper.id}
                    type="button"
                    className={`paper-swatch paper-preview-${paper.id} ${
                      scrapbookSettings.paper === paper.id ? 'active' : ''
                    }`}
                    style={{ backgroundColor: paper.color }}
                    title={paper.name}
                    onClick={() => onUpdateScrapbook({ paper: paper.id })}
                  >
                    <span>{paper.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="setting-group">
              <label htmlFor="scrapbook-frame-select" className="setting-label">
                Default Image Frame
              </label>
              <select
                id="scrapbook-frame-select"
                className="setting-select"
                value={scrapbookSettings.frameStyle}
                onChange={e =>
                  onUpdateScrapbook({ frameStyle: e.target.value })
                }
              >
                <option value="theme">Match Selected Theme</option>
                {FRAME_STYLES.map(frame => (
                  <option key={frame.id} value={frame.id}>
                    {frame.name} — {frame.description}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="settings-grid-row settings-sliders-row">
            <div className="setting-group">
              <div className="setting-label-row">
                <label htmlFor="scrapbook-rotation">Rotation Intensity</label>
                <span className="setting-value">
                  {scrapbookSettings.rotation}°
                </span>
              </div>
              <input
                id="scrapbook-rotation"
                type="range"
                min="0"
                max="10"
                value={scrapbookSettings.rotation}
                onChange={e =>
                  onUpdateScrapbook({ rotation: Number(e.target.value) })
                }
              />
            </div>

            <div className="setting-group">
              <div className="setting-label-row">
                <label htmlFor="scrapbook-overlap">Overlap & Layering</label>
                <span className="setting-value">
                  {scrapbookSettings.overlap}%
                </span>
              </div>
              <input
                id="scrapbook-overlap"
                type="range"
                min="0"
                max="20"
                value={scrapbookSettings.overlap}
                onChange={e =>
                  onUpdateScrapbook({ overlap: Number(e.target.value) })
                }
              />
            </div>

            <div className="setting-group">
              <span className="setting-label">Decorative Elements</span>
              <button
                type="button"
                className={`toggle-pill ${
                  scrapbookSettings.decorations ? 'on' : ''
                }`}
                onClick={() =>
                  onUpdateScrapbook({
                    decorations: !scrapbookSettings.decorations,
                  })
                }
              >
                <span className="toggle-dot" />
                {scrapbookSettings.decorations
                  ? 'Tape & Pushpins On'
                  : 'Tape & Pushpins Off'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default LayoutSettingsPanel
