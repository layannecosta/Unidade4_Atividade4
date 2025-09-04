import { useState, useEffect } from 'react'

const INITIAL = { 
  title: '', 
  price: 0, 
  author: '', 
  genre: 'Ficção', 
  description: ''
}

const GENRES = [
  'Ficção', 'Romance', 'Mistério', 'Thriller', 'Fantasia', 'Ficção Científica',
  'Terror', 'Aventura', 'Drama', 'Comédia', 'Biografia', 'História',
  'Autoajuda', 'Negócios', 'Tecnologia', 'Ciência', 'Arte', 'Filosofia',
  'Religião', 'Poesia', 'Infantil', 'Jovem Adulto', 'Culinária', 'Decoração'
]

export default function BookForm({ onSubmit, onCancel, initialData = null, isEdit = false }) {
  const [form, setForm] = useState(INITIAL)
  const [submitting, setSubmitting] = useState(false)

  // Preencher formulário com dados iniciais quando em modo de edição
  useEffect(() => {
    if (initialData && isEdit) {
      setForm({
        title: initialData.title || '',
        price: initialData.price || 0,
        author: initialData.author || '',
        genre: initialData.genre || 'Ficção',
        description: initialData.description || ''
      })
    }
  }, [initialData, isEdit])

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function resetForm() {
    setForm(INITIAL)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting) return
    
    // Validação básica
    if (!form.title.trim() || !form.author.trim()) {
      alert('❌ Título e autor são obrigatórios!')
      return
    }

    if (form.price < 0) {
      alert('❌ O preço não pode ser negativo!')
      return
    }
    
    setSubmitting(true)
    try {
      await onSubmit(form)
      if (!isEdit) {
        resetForm() // Reset apenas para novo livro
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error)
      alert('❌ Erro ao salvar livro. Tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  function handleCancel() {
    if (!isEdit) {
      resetForm()
    }
    onCancel()
  }

  return (
    <form onSubmit={handleSubmit} className="book-form-compact">
      <div className="form-row">
        <label className="form-field">
          <span className="field-label">📚 Título do Livro *</span>
          <input 
            value={form.title} 
            onChange={(e) => set('title', e.target.value)} 
            required 
            placeholder="Digite o título do livro"
            disabled={submitting}
            maxLength="100"
          />
        </label>

        <label className="form-field">
          <span className="field-label">✍️ Autor *</span>
          <input 
            value={form.author} 
            onChange={(e) => set('author', e.target.value)} 
            required
            placeholder="Nome do autor"
            disabled={submitting}
            maxLength="50"
          />
        </label>
      </div>

      <div className="form-row">
        <label className="form-field">
          <span className="field-label">🎭 Gênero</span>
          <select 
            value={form.genre} 
            onChange={(e) => set('genre', e.target.value)}
            disabled={submitting}
          >
            {GENRES.map(genre => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </label>

        <label className="form-field">
          <span className="field-label">💰 Preço (R$) *</span>
          <input 
            type="number" 
            step="0.01"
            min="0"
            max="9999.99"
            value={form.price} 
            onChange={(e) => set('price', Number(e.target.value))} 
            required 
            placeholder="0.00"
            disabled={submitting}
          />
        </label>
      </div>

      <label className="form-field full-width">
        <span className="field-label">📝 Sinopse</span>
        <textarea 
          value={form.description} 
          onChange={(e) => set('description', e.target.value)}
          placeholder="Descreva brevemente o enredo ou conteúdo do livro..."
          rows="3"
          disabled={submitting}
          maxLength="500"
        />
        <small className="char-counter">
          {form.description.length}/500 caracteres
        </small>
      </label>

      <div className="form-actions">
        <button 
          type="submit" 
          className="btn primary"
          disabled={submitting || !form.title.trim() || !form.author.trim()}
        >
          {submitting ? (
            <>⏳ {isEdit ? 'Salvando...' : 'Adicionando...'}</>
          ) : (
            <>{isEdit ? '💾 Salvar Alterações' : '➕ Adicionar à Biblioteca'}</>
          )}
        </button>
        <button 
          type="button" 
          onClick={handleCancel}
          className="btn secondary"
          disabled={submitting}
        >
          ❌ Cancelar
        </button>
      </div>
    </form>
  )
}