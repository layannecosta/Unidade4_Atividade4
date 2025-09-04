import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import BookDetail from './pages/BookDetail'
import './styles.css'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="*" element={<div className="error-page">📚 Página não encontrada - <a href="/">Voltar ao início</a></div>} />
        </Routes>
      </main>
      <footer className="footer">Feito com ❤️ – BookShop</footer>
    </div>
  )
}