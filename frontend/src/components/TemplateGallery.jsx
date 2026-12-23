
import { useState } from 'react'
import {
  BookOpen,
  LayoutGrid,
  PanelsTopLeft,
  Newspaper,
  Sparkles,
  Check,
  ArrowRight,
  Plus,
} from 'lucide-react'

import {
  templates,
  templateCategories,
} from '../templates/templateData'

import './TemplateGallery.css'

const formatIcons = {
  notebook: BookOpen,
  single: PanelsTopLeft,
  grid: LayoutGrid,
  freeform: Sparkles,
  magazine: Newspaper,
}

const formatNames = {
  notebook: 'Open Notebook · Two Pages',
  single: 'Single Scrapbook Page',
  grid: 'Classic Grid',
  freeform: 'Freeform Mood Board',
  magazine: 'Magazine-Style Collage',
}

function TemplatePreview({ template }) {
  const format = template.format

  return (
    <div
      className={`template-preview preview-${format}`}
      style={{
        '--preview-bg': template.background,
        '--preview-accent': template.accent,
      }}
    >
      {format === 'notebook' && (
        <div className="preview-notebook">
          <div className="preview-page">
            <span className="preview-flower">✿</span>
            <div className="preview-photo photo-one" />
            <div className="preview-photo photo-two" />
            <span className="preview-note">Dream big ♡</span>
          </div>

          <div className="preview-spine" />

          <div className="preview-page">
            <span className="preview-title">My Dreams</span>
            <div className="preview-photo photo-three" />
            <div className="preview-photo photo-four" />
            <span className="preview-star">✦</span>
          </div>
        </div>
      )}

      {format === 'single' && (
        <div className="preview-single">
          <span className="preview-heading">My Dream Life</span>
          <div className="preview-photo photo-one" />
          <div className="preview-photo photo-two" />
          <div className="preview-photo photo-three" />
          <span className="preview-flower">✿</span>
          <span className="preview-note">Make it happen ♡</span>
        </div>
      )}

      {format === 'grid' && (
        <div className="preview-grid">
          {Array.from({ length: 9 }).map((_, index) => (
            <div
              key={index}
              className={`preview-grid-cell grid-cell-${index + 1}`}
            />
          ))}
        </div>
      )}

      {format === 'freeform' && (
        <div className="preview-freeform">
          <span className="preview-heading">Dream Big</span>
          <div className="preview-photo free-photo-one" />
          <div className="preview-photo free-photo-two" />
          <div className="preview-photo free-photo-three" />
          <span className="preview-flower">✿</span>
          <span className="preview-note">Good vibes ♡</span>
        </div>
      )}

      {format === 'magazine' && (
        <div className="preview-magazine">
          <span className="magazine-small-title">THE VISION EDIT</span>
          <span className="magazine-heading">MY DREAM LIFE</span>
          <div className="magazine-photo magazine-photo-one" />
          <div className="magazine-photo magazine-photo-two" />
          <span className="magazine-caption">A life I love.</span>
        </div>
      )}
    </div>
  )
}

function TemplateGallery({
  onSelectTemplate,
  onStartBlank,
}) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedTemplate, setSelectedTemplate] = useState(null)

  const filteredTemplates =
    activeCategory === 'All'
      ? templates
      : templates.filter(
          template => template.category === activeCategory
        )

  const handleUseTemplate = () => {
    const template = templates.find(
      item => item.id === selectedTemplate
    )

    if (template && onSelectTemplate) {
      onSelectTemplate(template)
    }
  }

  return (
    <section className="template-gallery">

      <div className="template-gallery-heading">
        <div>
          <span className="template-eyebrow">
            CREATE SOMETHING BEAUTIFUL
          </span>

          <h2>Choose Your Template</h2>

          <p>
            Start with a beautiful design and make it your own.
          </p>
        </div>

        <button
          className="blank-template-button"
          onClick={onStartBlank}
        >
          <Plus size={17} />
          Start from Blank
        </button>
      </div>

      <div className="template-category-list">
        {templateCategories.map(category => (
          <button
            key={category}
            className={
              activeCategory === category
                ? 'template-category active'
                : 'template-category'
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="template-card-grid">
        {filteredTemplates.map(template => {
          const FormatIcon = formatIcons[template.format]

          const isSelected =
            selectedTemplate === template.id

          return (
            <button
              key={template.id}
              className={`template-card ${
                isSelected ? 'selected-template' : ''
              }`}
              onClick={() => setSelectedTemplate(template.id)}
            >
              <div className="template-card-preview">
                <TemplatePreview template={template} />

                {isSelected && (
                  <span className="template-selected-mark">
                    <Check size={17} />
                  </span>
                )}
              </div>

              <div className="template-card-info">
                <div className="template-card-title">
                  <h3>{template.name}</h3>
                  <span className="template-format-icon">
                    <FormatIcon size={16} />
                  </span>
                </div>

                <p>{template.description}</p>

                <span className="template-format-label">
                  {formatNames[template.format]}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      <div className="template-gallery-footer">
        <span>
          {filteredTemplates.length} templates available
        </span>

        <button
          className="use-template-button"
          disabled={!selectedTemplate}
          onClick={handleUseTemplate}
        >
          Use This Template
          <ArrowRight size={17} />
        </button>
      </div>

    </section>
  )
}

export default TemplateGallery
