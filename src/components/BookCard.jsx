import { Link } from 'react-router-dom'
import { useState } from 'react'

// Imagem fallback SVG para quando a imagem não carregar
const createFallbackBookCover = (title, author) => {
  const colors = [
    '#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', 
    '#10b981', '#06b6d4', '#ef4444', '#84cc16'
  ]
  const bgColor = colors[title.length % colors.length]
  const textColor = '#ffffff'
  
  // Criar iniciais do título
  const initials = title
    .split(' ')
    .slice(0, 2)
    .map(word => word[0])
    .join('')
    .toUpperCase()

  return `data:image/svg+xml,${encodeURIComponent(`
    <svg width="400" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="600" fill="${bgColor}"/>
      <rect x="20" y="40" width="360" height="520" fill="none" stroke="${textColor}" stroke-width="2" opacity="0.3"/>
      <text x="200" y="200" font-family="Arial, sans-serif" font-size="72" font-weight="bold" fill="${textColor}" text-anchor="middle" opacity="0.9">${initials}</text>
      <rect x="40" y="320" width="320" height="4" fill="${textColor}" opacity="0.6"/>
      <rect x="40" y="340" width="280" height="3" fill="${textColor}" opacity="0.4"/>
      <rect x="40" y="360" width="300" height="3" fill="${textColor}" opacity="0.4"/>
      <rect x="40" y="380" width="250" height="3" fill="${textColor}" opacity="0.4"/>
      <text x="200" y="450" font-family="Arial, sans-serif" font-size="16" fill="${textColor}" text-anchor="middle" opacity="0.7">${author}</text>
      <rect x="370" y="0" width="30" height="600" fill="${textColor}" opacity="0.1"/>
    </svg>
  `)}`
}

export default function BookCard({ book }) {
  const { id, title, thumbnail, price, author, genre, rating } = book
  const [imageError, setImageError] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)
  
  const renderStars = (rating) => {
    const stars = Math.round(rating || 0)
    return '⭐'.repeat(Math.min(stars, 5))
  }

  const handleImageError = () => {
    setImageError(true)
    setImageLoading(false)
  }

  const handleImageLoad = () => {
    setImageLoading(false)
    setImageError(false)
  }

  const displayImage = imageError 
    ? createFallbackBookCover(title, author)
    : thumbnail

  return (
    <Link to={`/books/${id}`} className="card book-card">
      <div className="book-cover">
        {imageLoading && (
          <div className="image-placeholder">
            <div className="placeholder-spinner"></div>
          </div>
        )}
        <img 
          src={displayImage}
          alt={`Capa do livro ${title}`} 
          loading="lazy"
          onError={handleImageError}
          onLoad={handleImageLoad}
          style={{ display: imageLoading ? 'none' : 'block' }}
        />
        <div className="book-spine"></div>
        {imageError && (
          <div className="fallback-indicator">
            📚
          </div>
        )}
      </div>
      <div className="card-body">
        <h3 className="book-title">{title}</h3>
        <p className="book-author">por {author}</p>
        <p className="book-genre">{genre}</p>
        {rating && (
          <div className="book-rating">
            {renderStars(rating)} <span className="rating-text">({rating.toFixed(1)})</span>
          </div>
        )}
        <div className="book-price">
          <strong>R$ {(price * 5.5).toFixed(2)}</strong>
        </div>
      </div>
    </Link>
  )
}