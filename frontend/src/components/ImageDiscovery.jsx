
import { useEffect, useRef, useState } from 'react'
import {
  Search,
  Sparkles,
  Plus,
  LoaderCircle,
  Image as ImageIcon,
  Heart,
  WandSparkles,
  X,
} from 'lucide-react'

import './ImageDiscovery.css'

// ======================================
// CATEGORIES
// ======================================

const categories = [
  { name: 'All', terms: [] },
  { name: 'Career', terms: ['career', 'office', 'programming', 'technology'] },
  { name: 'Travel', terms: ['travel', 'beach', 'mountain', 'destination'] },
  { name: 'Fitness', terms: ['fitness', 'gym', 'workout', 'yoga'] },
  { name: 'Study', terms: ['study', 'books', 'education', 'university'] },
  { name: 'Money', terms: ['money', 'finance', 'savings', 'wealth'] },
  { name: 'Lifestyle', terms: ['lifestyle', 'fashion', 'wellness', 'luxury'] },
  { name: 'Home', terms: ['house', 'interior', 'bedroom', 'architecture'] },
]

// ======================================
// RELATED SEARCH SUGGESTIONS
// ======================================

const suggestionDatabase = {
  career: [
    'software engineer workspace',
    'coding desk setup',
    'modern office aesthetic',
    'technology career',
    'professional workspace',
    'successful entrepreneur',
  ],

  travel: [
    'tropical beach vacation',
    'beautiful mountain destinations',
    'luxury travel aesthetic',
    'passport and travel essentials',
    'dream holiday destinations',
    'European city streets',
  ],

  fitness: [
    'aesthetic gym motivation',
    'healthy lifestyle',
    'yoga and wellness',
    'workout inspiration',
    'fitness goals',
    'morning exercise routine',
  ],

  study: [
    'aesthetic study desk',
    'university student life',
    'study motivation',
    'minimalist study setup',
    'books and notebooks',
    'graduation inspiration',
  ],

  money: [
    'financial freedom',
    'wealth and success',
    'saving money goals',
    'luxury lifestyle',
    'financial planning',
    'entrepreneur success',
  ],

  lifestyle: [
    'minimalist lifestyle',
    'self care aesthetic',
    'elegant fashion inspiration',
    'luxury lifestyle',
    'morning routine',
    'wellness inspiration',
  ],

  home: [
    'dream home interior',
    'modern bedroom design',
    'luxury house exterior',
    'minimalist living room',
    'beautiful kitchen design',
    'cozy home aesthetic',
  ],

  default: [
    'dream life aesthetic',
    'success motivation',
    'beautiful lifestyle',
    'dream destinations',
    'personal growth inspiration',
    'vision board aesthetic',
  ],
}

// ======================================
// CATEGORY DETECTION
// ======================================

function detectCategory(searchTerm) {
  const text = searchTerm.toLowerCase()

  const keywords = {
    Money: [
      'money', 'rich', 'wealth', 'finance',
      'saving', 'investment', 'budget', 'income', 'salary',
    ],

    Career: [
      'career', 'job', 'software', 'engineer',
      'coding', 'programming', 'office', 'technology',
    ],

    Travel: [
      'travel', 'trip', 'beach', 'mountain',
      'vacation', 'holiday', 'destination',
    ],

    Fitness: [
      'fitness', 'gym', 'workout',
      'running', 'exercise', 'yoga',
    ],

    Study: [
      'study', 'student', 'exam', 'college',
      'university', 'graduation', 'education',
    ],

    Home: [
      'home', 'house', 'bedroom',
      'interior', 'kitchen', 'decor',
    ],

    Lifestyle: [
      'lifestyle', 'fashion', 'wellness', 'luxury',
    ],
  }

  for (const [category, words] of Object.entries(keywords)) {
    if (words.some(word => text.includes(word))) {
      return category
    }
  }

  return null
}

// ======================================
// GET RELATED SUGGESTIONS
// ======================================

function getSearchSuggestions(searchTerm) {
  const text = searchTerm.toLowerCase().trim()

  if (!text) {
    return suggestionDatabase.default
  }

  const detected = detectCategory(text)

  const categorySuggestions = {
    Career: suggestionDatabase.career,
    Travel: suggestionDatabase.travel,
    Fitness: suggestionDatabase.fitness,
    Study: suggestionDatabase.study,
    Money: suggestionDatabase.money,
    Lifestyle: suggestionDatabase.lifestyle,
    Home: suggestionDatabase.home,
  }

  const suggestions =
    categorySuggestions[detected] || suggestionDatabase.default

  const words = text
    .split(/\s+/)
    .filter(word => word.length > 2)

  const matching = suggestions.filter(suggestion =>
    words.some(word => suggestion.toLowerCase().includes(word))
  )

  return [
    ...matching,
    ...suggestions.filter(item => !matching.includes(item)),
  ].slice(0, 6)
}

// ======================================
// RELEVANCE KEYWORDS
// ======================================

const relevanceKeywords = {
  Travel: [
    'travel', 'destination', 'beach', 'ocean', 'sea',
    'mountain', 'vacation', 'tourism', 'airport',
    'airplane', 'passport', 'hotel', 'adventure',
    'landscape', 'island', 'roadtrip', 'scenic',
    'backpacking', 'city', 'journey', 'road',
  ],

  Career: [
    'career', 'office', 'business', 'technology',
    'programming', 'coding', 'laptop', 'workspace',
    'professional', 'entrepreneur', 'success', 'meeting',
  ],

  Fitness: [
    'fitness', 'gym', 'workout', 'exercise',
    'yoga', 'running', 'training', 'strength',
    'sport', 'wellness', 'muscle',
  ],

  Study: [
    'study', 'books', 'education', 'university',
    'student', 'library', 'learning', 'notebook',
    'graduation', 'classroom', 'school', 'reading',
  ],

  Money: [
    'money', 'wealth', 'finance', 'savings',
    'investment', 'business', 'success', 'income',
    'budget', 'financial', 'entrepreneur',
  ],

  Lifestyle: [
    'lifestyle', 'fashion', 'luxury', 'wellness',
    'aesthetic', 'beauty', 'selfcare', 'minimalism',
    'elegance', 'living',
  ],

  Home: [
    'home', 'house', 'interior', 'bedroom',
    'architecture', 'kitchen', 'livingroom',
    'furniture', 'decor', 'apartment', 'villa',
  ],
}

// ======================================
// CLEAN IMAGE TITLE
// ======================================

function cleanImageTitle(tags, fallback) {
  if (!tags) return fallback

  return tags
    .split(',')
    .slice(0, 3)
    .map(tag => tag.trim())
    .filter(Boolean)
    .join(', ') || fallback
}

// ======================================
// IMAGE RELEVANCE SCORING
// ======================================

function calculateRelevance(tags, queryWords, categoryWords) {
  let score = 0
  let queryMatches = 0

  queryWords.forEach(word => {
    const matched = tags.some(tag =>
      tag === word || tag.includes(word) || word.includes(tag)
    )

    if (matched) {
      queryMatches++
      score += 5
    }
  })

  categoryWords.forEach(word => {
    if (tags.some(tag => tag === word || tag.includes(word))) {
      score += 2
    }
  })

  return { score, queryMatches }
}

// ======================================
// IMAGE DISCOVERY COMPONENT
// ======================================

function ImageDiscovery({ onAddImage }) {
  const [goal, setGoal] = useState('')
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [activeCategory, setActiveCategory] = useState('All')
  const [favorites, setFavorites] = useState([])
  const [showFavorites, setShowFavorites] = useState(false)
  const [searchHistory, setSearchHistory] = useState([])
  const [toast, setToast] = useState('')

  const toastTimer = useRef(null)

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        clearTimeout(toastTimer.current)
      }
    }
  }, [])

  // ======================================
  // SHOW NOTIFICATION
  // ======================================

  const showNotification = message => {
    setToast(message)

    if (toastTimer.current) {
      clearTimeout(toastTimer.current)
    }

    toastTimer.current = setTimeout(() => {
      setToast('')
    }, 2500)
  }

  // ======================================
  // PIXABAY IMAGE SEARCH
  // ======================================

  const searchImages = async (searchTerm, categoryName = 'All') => {
    const cleanQuery = searchTerm.trim()

    if (!cleanQuery) {
      setError('Please enter a goal or search keyword.')
      return
    }

    setLoading(true)
    setError('')
    setImages([])
    setShowFavorites(false)

    try {
      const response = await fetch(
        `http://localhost:5000/api/images?q=${encodeURIComponent(cleanQuery)}`
      )

      if (!response.ok) {
        let message = 'Image search failed.'

        try {
          const errorData = await response.json()
          message = errorData.error || message
        } catch {
          // Use the default message.
        }

        throw new Error(message)
      }

      const data = await response.json()

      if (!Array.isArray(data.hits)) {
        throw new Error('Unexpected Pixabay response.')
      }

      const detectedCategory =
        categoryName !== 'All'
          ? categoryName
          : detectCategory(cleanQuery)

      const categoryWords =
        relevanceKeywords[detectedCategory] || []

      const queryWords = cleanQuery
        .toLowerCase()
        .split(/[\s,]+/)
        .filter(word => word.length > 2)

      const relevantImages = data.hits.map(image => {
        const tags = (image.tags || '')
          .toLowerCase()
          .split(',')
          .map(tag => tag.trim())
          .filter(Boolean)

        const relevance = calculateRelevance(
          tags,
          queryWords,
          categoryWords
        )

        return {
          image,
          ...relevance,
        }
      })

      const filteredImages = relevantImages
        .filter(item => item.queryMatches > 0)
        .sort((a, b) => {
          if (b.score !== a.score) {
            return b.score - a.score
          }

          return (b.image.likes || 0) - (a.image.likes || 0)
        })

      const results = filteredImages.map(({ image }) => {
        const imageUrls = [
          image.webformatURL,
          image.largeImageURL,
          image.previewURL,
        ].filter((url, index, urls) =>
          url && urls.indexOf(url) === index
        )

        const title = cleanImageTitle(
          image.tags,
          cleanQuery
        )

        return {
          id: image.id,
          title,
          name: title,
          imageUrls,
          url: imageUrls[0] || '',
          originalUrl: image.largeImageURL || '',
          sourceUrl: image.pageURL || '',
          attribution: image.user || 'Pixabay contributor',
          width: image.imageWidth || 1,
          height: image.imageHeight || 1,
        }
      }).filter(image => image.url)

      setImages(results)

      setSearchHistory(previous => [
        cleanQuery,
        ...previous.filter(item => item !== cleanQuery),
      ].slice(0, 5))

      if (results.length === 0) {
        setError('No relevant images found. Try a different keyword.')
      }
    } catch (err) {
      console.error('Pixabay search error:', err)

      setError(
        err.message || 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  // ======================================
  // SEARCH SUBMISSION
  // ======================================

  const handleGoalSubmit = event => {
    event.preventDefault()

    const detected = detectCategory(goal)

    setActiveCategory(detected || 'All')
    searchImages(goal, detected || 'All')
  }

  // ======================================
  // SEARCH A SUGGESTION
  // ======================================

  const handleSuggestion = suggestion => {
    setGoal(suggestion)

    const detected = detectCategory(suggestion)

    setActiveCategory(detected || 'All')
    searchImages(suggestion, detected || 'All')
  }

  // ======================================
  // CATEGORY FILTER
  // ======================================

  const handleCategory = category => {
    setActiveCategory(category.name)
    setShowFavorites(false)

    if (category.name === 'All') {
      if (goal.trim()) {
        searchImages(goal, 'All')
      } else {
        setImages([])
        setError('')
      }
      return
    }

    const searchTerm = goal.trim() || category.terms[0]

    setGoal(searchTerm)
    searchImages(searchTerm, category.name)
  }

  // ======================================
  // FAVORITES
  // ======================================

  const toggleFavorite = image => {
    const exists = favorites.some(item => item.id === image.id)

    setFavorites(previous =>
      exists
        ? previous.filter(item => item.id !== image.id)
        : [...previous, image]
    )

    showNotification(
      exists ? 'Removed from favorites.' : 'Saved to favorites!'
    )
  }

  const isFavorite = id =>
    favorites.some(item => item.id === id)

  const toggleFavoritesView = () => {
    setShowFavorites(previous => !previous)
    setError('')
  }

  // ======================================
  // FIND SIMILAR IMAGES
  // ======================================

  const findSimilar = image => {
    const firstTags = image.title
      .split(',')
      .slice(0, 2)
      .join(' ')
      .replace(/[_-]/g, ' ')
      .trim()

    setGoal(firstTags)
    setActiveCategory('All')
    searchImages(firstTags, 'All')
  }

  // ======================================
  // ADD IMAGE TO BOARD
  // ======================================

  const handleAddToBoard = image => {
    if (typeof onAddImage !== 'function') {
      showNotification('Unable to add image. Please try again.')
      return
    }

    const added = onAddImage(image)

    if (added === false) {
      showNotification('This image is already on your board.')
    } else {
      showNotification('Image added to your vision board!')
    }
  }

  // ======================================
  // DISPLAYED IMAGES
  // ======================================

  const displayedImages = showFavorites
    ? favorites
    : images

  // ======================================
  // UI
  // ======================================

  return (
    <section className="discovery-section">

      <div className="discovery-heading">
        <span className="discovery-eyebrow">
          <Sparkles size={14} />
          INSPIRE YOUR FUTURE
        </span>

        <h2>
          Find images for your <span>dreams.</span>
        </h2>

        <p>
          Discover beautiful inspiration and add it to
          your personal vision board.
        </p>
      </div>

      {/* SEARCH BAR */}

      <form
        className="discovery-search"
        onSubmit={handleGoalSubmit}
      >
        <Search size={19} />

        <input
          value={goal}
          onChange={event => setGoal(event.target.value)}
          placeholder="Search your dreams, goals or inspiration..."
        />

        {goal && (
          <button
            type="button"
            className="clear-search"
            onClick={() => {
              setGoal('')
              setImages([])
              setError('')
            }}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}

        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Discover'}
          <Sparkles size={15} />
        </button>
      </form>

      {/* RELATED SEARCH SUGGESTIONS */}

      <div className="discovery-suggestions">
        <span>
          <Sparkles size={13} />
          {goal.trim()
            ? 'RELATED SEARCH SUGGESTIONS'
            : 'POPULAR INSPIRATION SEARCHES'}
        </span>

        <div className="suggestion-list">
          {getSearchSuggestions(goal).map(suggestion => (
            <button
              key={suggestion}
              type="button"
              disabled={loading}
              onClick={() => handleSuggestion(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}

      <div className="discovery-category-section">
        <div className="discovery-category-heading">
          EXPLORE CATEGORIES
        </div>

        <div className="discovery-categories">
          {categories.map(category => (
            <button
              key={category.name}
              className={
                activeCategory === category.name
                  ? 'category-active'
                  : ''
              }
              onClick={() => handleCategory(category)}
              type="button"
              disabled={loading}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* RECENT SEARCHES */}

      {searchHistory.length > 0 && !showFavorites && (
        <div className="discovery-history">
          <span>Recent searches:</span>

          {searchHistory.map(item => (
            <button
              key={item}
              type="button"
              disabled={loading}
              onClick={() => {
                setGoal(item)

                const detected = detectCategory(item)

                setActiveCategory(detected || 'All')
                searchImages(item, detected || 'All')
              }}
            >
              {item.length > 25
                ? `${item.slice(0, 25)}...`
                : item}
            </button>
          ))}
        </div>
      )}

      {/* RESULTS HEADING */}

      <div className="discovery-results-heading">
        <div>
          <h3>
            {showFavorites
              ? 'Your favorites'
              : 'Explore inspiration'}
          </h3>

          <span>
            {displayedImages.length} images
          </span>
        </div>

        <button
          className={`favorites-toggle ${
            showFavorites ? 'favorites-active' : ''
          }`}
          onClick={toggleFavoritesView}
          type="button"
        >
          <Heart size={15} />
          {showFavorites ? 'Back to results' : `Favorites (${favorites.length})`}
        </button>
      </div>

      {/* LOADING */}

      {loading && (
        <div className="discovery-loading">
          <LoaderCircle
            className="loading-spinner"
            size={26}
          />

          <p>Finding relevant inspiration...</p>
        </div>
      )}

      {/* ERROR */}

      {error && !loading && (
        <p className="discovery-error">
          {error}
        </p>
      )}

      {/* IMAGE GALLERY */}

      {!loading && displayedImages.length > 0 && (
        <div className="discovery-grid">
          {displayedImages.map(image => (
            <article
              className="discovery-card"
              key={image.id}
            >
              <div className="discovery-image-wrapper">

                <img
                  src={image.imageUrls?.[0] || image.url}
                  alt={image.title || 'VisionAI inspiration'}
                  loading="lazy"
                  decoding="async"
                  onError={event => {
                    const img = event.currentTarget
                    const urls = image.imageUrls || [image.url]

                    const currentIndex = Number(
                      img.dataset.fallbackIndex || 0
                    )

                    const nextIndex = currentIndex + 1

                    if (nextIndex < urls.length) {
                      img.dataset.fallbackIndex = String(nextIndex)
                      img.src = urls[nextIndex]
                    } else {
                      img.style.display = 'none'
                      img.parentElement.classList.add(
                        'image-load-failed'
                      )
                    }
                  }}
                />

                {/* FAVORITE BUTTON */}

                <button
                  className={`image-favorite-button ${
                    isFavorite(image.id) ? 'is-favorite' : ''
                  }`}
                  onClick={() => toggleFavorite(image)}
                  type="button"
                  title={
                    isFavorite(image.id)
                      ? 'Remove from favorites'
                      : 'Add to favorites'
                  }
                  aria-label="Toggle favorite"
                >
                  <Heart
                    size={17}
                    fill={
                      isFavorite(image.id)
                        ? 'currentColor'
                        : 'none'
                    }
                  />
                </button>

                {/* HOVER ACTIONS */}

                <div className="discovery-card-overlay">
                  <button
                    onClick={() => handleAddToBoard(image)}
                    type="button"
                  >
                    <Plus size={16} />
                    Add to board
                  </button>

                  <button
                    onClick={() => findSimilar(image)}
                    type="button"
                    disabled={loading}
                  >
                    <WandSparkles size={15} />
                    Similar
                  </button>
                </div>
              </div>

              {/* IMAGE INFORMATION */}

              <div className="discovery-card-info">
                <span title={image.title}>
                  {image.title}
                </span>

                {image.sourceUrl && (
                  <a
                    href={image.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Image source ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* EMPTY FAVORITES */}

      {!loading &&
        showFavorites &&
        favorites.length === 0 && (
          <div className="discovery-empty">
            <Heart size={35} />
            <p>
              You haven't saved any favorite images yet.
            </p>
          </div>
        )}

      {/* EMPTY SEARCH */}

      {!loading &&
        !showFavorites &&
        !error &&
        images.length === 0 && (
          <div className="discovery-empty">
            <ImageIcon size={35} />
            <p>
              Search for your dreams to discover
              beautiful inspiration.
            </p>
          </div>
        )}

      {/* SUCCESS NOTIFICATION */}

      {toast && (
        <div className="discovery-toast" role="status">
          <span className="toast-check">✓</span>
          {toast}
        </div>
      )}

    </section>
  )
}

export default ImageDiscovery
