import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function Header() {
  const [params, setParams] = useSearchParams()
  const [term, setTerm] = useState(() => params.get('q') ?? '')
  const navigate = useNavigate()

  useEffect(() => {
    const q = params.get('q') ?? ''
    setTerm(q)
  }, [params])

  function onSubmit(e) {
    e.preventDefault()
    const next = new URLSearchParams(params)
    if (term) next.set('q', term)
    else next.delete('q')
    next.set('page', '1')
    navigate(`/?${next.toString()}`)
  }

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="brand">📚 BookShop</Link>
        <form onSubmit={onSubmit} className="search">
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Buscar livros, autores, gêneros…"
            aria-label="Buscar livros"
          />
          <button type="submit">Buscar</button>
        </form>
        <nav className="nav">
          <Link to="/">📖 Biblioteca</Link>
        </nav>
      </div>
    </header>
  )
}