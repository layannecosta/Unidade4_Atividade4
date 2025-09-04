import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { deleteBook, fetchBook, updateBook } from '../api/books'
import BookForm from '../components/BookForm'
import Spinner from '../components/Spinner'

export default function BookDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const [state, setState] = useState({ loading: true, error: null, data: null })
  const [editing, setEditing] = useState(false)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    let cancelled = false
    setState({ loading: true, error: null, data: null })
    fetchBook(id)
      .then((data) => !cancelled && setState({ loading: false, error: null, data }))
      .catch((err) => !cancelled && setState({ loading: false, error: err.message, data: null }))
    return () => { cancelled = true }
  }, [id])

  if (state.loading) return <Spinner />
  if (state.error) return (
    <div className="error-container">
      <p className="error">❌ {state.error}</p>
      <Link to="/" className="btn primary">← Voltar à biblioteca</Link>
    </div>
  )

  const book = state.data

  async function handleDelete() {
    const confirmMessage = `Tem certeza que deseja remover "${book.title}" da biblioteca?`
    if (!confirm(confirmMessage)) return
    
    try {
      await deleteBook(book.id)
      alert('📚 Livro removido da biblioteca (simulado pela API).')
      nav('/')
    } catch (e) {
      alert('❌ Erro ao remover livro: ' + e.message)
    }
  }

  async function handleEdit(bookData) {
    try {
      await updateBook(id, bookData)
      alert('✅ Livro atualizado com sucesso!')
      setEditing(false)
      // Atualizar os dados localmente sem recarregar a página
      setState(prev => ({
        ...prev,
        data: { ...prev.data, ...bookData }
      }))
    } catch (error) {
      alert('❌ Erro ao atualizar livro: ' + error.message)
    }
  }

  const renderStars = (rating) => {
    const stars = Math.round(rating || 0)
    return '⭐'.repeat(Math.min(stars, 5))
  }

  const createFallbackBookCover = (title, author) => {
    const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']
    const bgColor = colors[title.length % colors.length]
    const initials = title.split(' ').slice(0, 2).map(word => word[0]).join('').toUpperCase()

    return `data:image/svg+xml,${encodeURIComponent(`
      <svg width="400" height="600" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="600" fill="${bgColor}"/>
        <text x="200" y="200" font-family="Arial, sans-serif" font-size="72" font-weight="bold" fill="white" text-anchor="middle">${initials}</text>
        <text x="200" y="450" font-family="Arial, sans-serif" font-size="16" fill="white" text-anchor="middle" opacity="0.8">${author}</text>
      </svg>
    `)}`
  }

  if (editing) {
    return (
      <div className="detail-edit-mode">
        <div className="form-header">
          <h2>✏️ Editando: {book.title}</h2>
          <button 
            onClick={() => setEditing(false)} 
            className="close-form-btn"
            aria-label="Cancelar edição"
          >
            ✕
          </button>
        </div>
        <BookForm 
          initialData={book}
          isEdit={true}
          onSubmit={handleEdit} 
          onCancel={() => setEditing(false)}
        />
      </div>
    )
  }

  return (
    <article className="detail book-detail">
      <div className="detail-hero">
        <div className="book-cover-large">
          <img 
            src={imageError ? createFallbackBookCover(book.title, book.author) : book.thumbnail}
            alt={`Capa do livro ${book.title}`}
            onError={() => setImageError(true)}
          />
          <div className="book-spine-large"></div>
          {imageError && (
            <div className="fallback-indicator-large">
              📚 Capa gerada
            </div>
          )}
        </div>
        
        <div className="book-info">
          <div className="book-meta">
            <span className="genre-badge">{book.genre}</span>
            {book.rating > 0 && (
              <div className="rating-large">
                {renderStars(book.rating)} 
                <span className="rating-number">({book.rating.toFixed(1)})</span>
              </div>
            )}
          </div>
          
          <h1 className="book-title-large">{book.title}</h1>
          <p className="book-author-large">por <strong>{book.author}</strong></p>
          
          <div className="book-details-grid">
            <div className="detail-item">
              <span className="detail-label">📚 Editora:</span>
              <span className="detail-value">{book.publisher}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">📄 Páginas:</span>
              <span className="detail-value">{book.pages}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">🌍 Idioma:</span>
              <span className="detail-value">{book.language}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">📅 Publicação:</span>
              <span className="detail-value">{book.publicationYear}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">📖 ISBN:</span>
              <span className="detail-value">{book.isbn}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">📦 Estoque:</span>
              <span className={`detail-value ${book.stock === 0 ? 'out-of-stock' : ''}`}>
                {book.stock > 0 ? `${book.stock} unidades` : 'Indisponível'}
              </span>
            </div>
          </div>

          {book.description && (
            <div className="book-description">
              <h3>📝 Sinopse</h3>
              <p>{book.description}</p>
            </div>
          )}

          <div className="book-price-section">
            <div className="price-large">R$ {(book.price * 5.5).toFixed(2)}</div>
            <p className="price-note">💳 Parcelamento disponível</p>
          </div>

          <div className="actions">
            <button 
              onClick={() => setEditing(true)} 
              className="btn primary"
            >
              ✏️ Editar Livro
            </button>
            <button 
              onClick={handleDelete} 
              className="btn danger"
            >
              🗑️ Remover
            </button>
          </div>
          
          <Link to="/" className="back">
            ← Voltar à biblioteca
          </Link>
        </div>
      </div>

      {book.images && book.images.length > 1 && (
        <div className="gallery-section">
          <h3>📷 Galeria de Imagens</h3>
          <div className="gallery">
            {book.images.map((src, i) => (
              <div key={i} className="gallery-item">
                <img 
                  src={src} 
                  alt={`${book.title} - imagem ${i+1}`} 
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = createFallbackBookCover(book.title, book.author)
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}