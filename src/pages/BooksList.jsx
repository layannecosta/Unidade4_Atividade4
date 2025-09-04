import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fetchBooks } from '../api/books'
import BookCard from '../components/BookCard'
import Spinner from '../components/Spinner'

const PAGE_SIZE = 12

export default function BooksList() {
  const [params, setParams] = useSearchParams()
  const page = Number(params.get('page') ?? '1')
  const q = params.get('q') ?? ''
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

  if (state.loading) return <Spinner />
  if (state.error) return <p className="error">❌ {state.error}</p>

  const { products: books, total } = state.data
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  return (
    <section className="books-section">
      <div className="section-header">
        <h2>📚 Nossa Biblioteca</h2>
        {q && <p className="search-result">Resultados para: "<strong>{q}</strong>"</p>}
        <p className="books-count">
          {total} {total === 1 ? 'livro encontrado' : 'livros encontrados'}
        </p>
      </div>

      {books.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📖</div>
          <h3>Nenhum livro encontrado</h3>
          <p>Tente buscar por outro termo ou navegue pelos gêneros disponíveis.</p>
        </div>
      )}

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
    </section>
  )
}