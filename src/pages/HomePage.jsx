import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fetchBooks, createBook } from '../api/books'
import BookCard from '../components/BookCard'
import BookForm from '../components/BookForm'
import Spinner from '../components/Spinner'

const PAGE_SIZE = 12

export default function HomePage() {
  const [params, setParams] = useSearchParams()
  const page = Number(params.get('page') ?? '1')
  const q = params.get('q') ?? ''
  const showForm = params.get('add') === 'true'
  const skip = useMemo(() => (page - 1) * PAGE_SIZE, [page])

  const [state, setState] = useState({ loading: true, error: null, data: null })

  useEffect(() => {
    let cancelled = false
    setState((s) => ({ ...s, loading: true, error: null }))
    fetchBooks({ limit: PAGE_SIZE, skip, q })
      .then((data) => !cancelled && setState({ loading: false, error: null, data }))
      .catch((err) => !cancelled && setState({ loading: false, error: err.message, data: null }))
    return () => { cancelled = true }
  }, [page, q, skip])

  function go(to) {
    const next = new URLSearchParams(params)
    next.set('page', String(to))
    setParams(next)
  }

  function toggleForm() {
    const next = new URLSearchParams(params)
    if (showForm) {
      next.delete('add')
    } else {
      next.set('add', 'true')
    }
    setParams(next)
  }

  async function handleBookSubmit(bookData) {
    try {
      await createBook(bookData)
      alert('📚 Livro adicionado à biblioteca (simulado)!')
      // Fechar o formulário
      const next = new URLSearchParams(params)
      next.delete('add')
      setParams(next)
      // Recarregar a lista
      window.location.reload()
    } catch (error) {
      alert('Erro ao adicionar livro: ' + error.message)
    }
  }

  if (state.loading) return <Spinner />
  if (state.error) return <p className="error">❌ {state.error}</p>

  const { products: books, total } = state.data
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  return (
    <div className="home-page">
      {/* Seção do formulário (condicional) */}
      {showForm && (
        <section className="form-section">
          <div className="form-header">
            <h2>➕ Adicionar Novo Livro</h2>
            <button 
              onClick={toggleForm} 
              className="close-form-btn"
              aria-label="Fechar formulário"
            >
              ✕
            </button>
          </div>
          <BookForm onSubmit={handleBookSubmit} onCancel={toggleForm} />
        </section>
      )}

      {/* Seção principal da biblioteca */}
      <section className="books-section">
        <div className="section-header">
          <h2>📚 Nossa Biblioteca</h2>
          {q && <p className="search-result">Resultados para: "<strong>{q}</strong>"</p>}
          <div className="header-actions">
            <p className="books-count">
              {total} {total === 1 ? 'livro encontrado' : 'livros encontrados'}
            </p>
            <button 
              onClick={toggleForm} 
              className={`btn primary ${showForm ? 'active' : ''}`}
            >
              {showForm ? '📖 Ver Biblioteca' : '➕ Adicionar Livro'}
            </button>
          </div>
        </div>

        {/* Lista de livros - oculta quando o formulário está aberto */}
        {!showForm && (
          <>
            {books.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon">📖</div>
                <h3>Nenhum livro encontrado</h3>
                <p>Tente buscar por outro termo ou adicione um novo livro à coleção.</p>
                <button onClick={toggleForm} className="btn primary">
                  ➕ Adicionar Primeiro Livro
                </button>
              </div>
            )}

            {books.length > 0 && (
              <>
                <div className="grid books-grid">
                  {books.map((book) => <BookCard key={book.id} book={book} />)}
                </div>

                {totalPages > 1 && (
                  <div className="pager">
                    <button disabled={page <= 1} onClick={() => go(page - 1)}>
                      ← Anterior
                    </button>
                    <span>Página {page} de {totalPages}</span>
                    <button disabled={page >= totalPages} onClick={() => go(page + 1)}>
                      Próxima →
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </section>
    </div>
  )
}