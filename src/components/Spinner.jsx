export default function Spinner() {
  return (
    <div className="spinner-container">
      <div className="book-spinner">
        <div className="book-page"></div>
        <div className="book-page"></div>
        <div className="book-page"></div>
      </div>
      <p>Carregando livros...</p>
    </div>
  )
}