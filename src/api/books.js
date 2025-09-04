const BASE = 'https://dummyjson.com'

// Lista de capas de livros genéricas do Unsplash
const BOOK_COVERS = [
  'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1550399105-c4db5fb85c18?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1573126617899-41f1dffb196c?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1602722053020-af31042989d5?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1588202411270-27ad9a41bc37?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=400&h=600&fit=crop'
]

// Lista de autores fictícios mais realistas
const AUTHORS = [
  'Ana Silva Santos', 'Carlos Eduardo Lima', 'Beatriz Oliveira', 'Roberto Mendes',
  'Fernanda Costa', 'João Pedro Alves', 'Mariana Rodrigues', 'Paulo Henrique',
  'Cristina Ferreira', 'Miguel Santos', 'Juliana Pereira', 'André Nascimento',
  'Camila Barbosa', 'Rafael Sousa', 'Patrícia Gomes', 'Leonardo Martins',
  'Gabriela Ribeiro', 'Thiago Cardoso', 'Renata Carvalho', 'Bruno Teixeira',
  'Isabel Montenegro', 'Ricardo Sampaio', 'Luciana Freitas', 'Diego Moreira',
  'Vanessa Campos', 'Gustavo Pinto', 'Elisa Ramos', 'Fábio Correia'
]

// Mapeamento de categorias para gêneros literários
const GENRE_MAPPING = {
  'smartphones': 'Ficção Científica',
  'laptops': 'Tecnologia',
  'fragrances': 'Romance',
  'skincare': 'Autoajuda',
  'groceries': 'Culinária',
  'home-decoration': 'Decoração',
  'furniture': 'Arquitetura',
  'tops': 'Moda',
  'womens-dresses': 'Romance',
  'womens-shoes': 'Biografia',
  'mens-shirts': 'Aventura',
  'mens-shoes': 'Esportes',
  'mens-watches': 'História',
  'womens-watches': 'Drama',
  'womens-bags': 'Mistério',
  'womens-jewellery': 'Fantasia',
  'sunglasses': 'Thriller',
  'automotive': 'Aventura',
  'motorcycle': 'Ação',
  'lighting': 'Filosofia'
}

// Função para gerar uma capa baseada no ID do produto
function getBookCover(productId) {
  const index = (productId - 1) % BOOK_COVERS.length
  return BOOK_COVERS[index]
}

// Função para gerar múltiplas imagens de um livro
function getBookImages(productId, count = 3) {
  const images = []
  const startIndex = (productId - 1) % BOOK_COVERS.length
  
  for (let i = 0; i < count; i++) {
    const index = (startIndex + i) % BOOK_COVERS.length
    images.push(BOOK_COVERS[index])
  }
  
  return images
}

// Função para gerar autor baseado no ID
function getAuthor(productId) {
  const index = (productId - 1) % AUTHORS.length
  return AUTHORS[index]
}

// Função para mapear categoria para gênero literário
function getGenre(category) {
  return GENRE_MAPPING[category] || 'Ficção'
}

// Função para gerar títulos de livros mais realistas baseados na categoria
function generateBookTitle(originalTitle, category) {
  const bookTitlePrefixes = {
    'smartphones': ['A Era Digital', 'Conexões Virtuais', 'O Futuro Conectado'],
    'laptops': ['Código e Algoritmos', 'A Revolução Tech', 'Programando o Amanhã'],
    'fragrances': ['Perfume de Amor', 'Essências do Coração', 'Aromas da Paixão'],
    'skincare': ['Beleza Interior', 'O Poder da Autoestima', 'Cuidando de Si'],
    'groceries': ['Sabores da Vida', 'Culinária do Coração', 'A Mesa Familiar'],
    'home-decoration': ['Casa dos Sonhos', 'Espaços que Inspiram', 'Design de Vida'],
    'furniture': ['Móveis e Memórias', 'O Lar Perfeito', 'Arquitetura Íntima'],
    'womens-dresses': ['O Vestido Vermelho', 'Elegância Eterna', 'Moda e Destino'],
    'mens-watches': ['O Tempo Perdido', 'Cronômetros do Destino', 'Histórias no Tempo'],
    'automotive': ['Estradas do Destino', 'Velocidade e Paixão', 'Jornada Sem Fim']
  }

  const prefixes = bookTitlePrefixes[category] || ['Mistérios', 'Aventuras', 'Histórias']
  const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)]
  
  // Simplifica o título original mantendo apenas palavras-chave
  const cleanTitle = originalTitle
    .replace(/[^a-zA-Z\s]/g, '')
    .split(' ')
    .slice(0, 2)
    .join(' ')
  
  return `${randomPrefix} de ${cleanTitle}`
}

// Mapeamento para adaptar produtos como livros
function mapProductToBook(product) {
  const bookImages = getBookImages(product.id, 4)
  
  return {
    id: product.id,
    title: generateBookTitle(product.title, product.category),
    author: getAuthor(product.id),
    genre: getGenre(product.category),
    description: product.description,
    price: product.price,
    thumbnail: getBookCover(product.id),
    images: bookImages,
    rating: product.rating || 0,
    stock: product.stock || 0,
    isbn: `978-85-${String(product.id).padStart(2, '0')}-${Math.random().toString().substr(2, 5)}-${Math.floor(Math.random() * 10)}`,
    publisher: `Editora ${['Nova Era', 'Moderna', 'Clássica', 'Contemporânea', 'Universal', 'Brasil', 'Cultura'][product.id % 7]}`,
    pages: Math.floor(Math.random() * 400) + 150, // Entre 150-550 páginas
    language: 'Português',
    publicationYear: 2018 + (product.id % 6) // Entre 2018-2023
  }
}

function mapBookToProduct(book) {
  return {
    title: book.title,
    brand: book.author,
    category: book.genre,
    description: book.description,
    price: book.price
  }
}

export async function fetchBooks({ limit = 12, skip = 0, q = '' } = {}) {
  const url = q
    ? `${BASE}/products/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`
    : `${BASE}/products?limit=${limit}&skip=${skip}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Falha ao buscar livros')
  
  const data = await res.json()
  return {
    ...data,
    products: data.products.map(mapProductToBook)
  }
}

export async function fetchBook(id) {
  const res = await fetch(`${BASE}/products/${id}`)
  if (!res.ok) throw new Error('Livro não encontrado')
  
  const product = await res.json()
  return mapProductToBook(product)
}

export async function createBook(bookData) {
  const productData = mapBookToProduct(bookData)
  
  const res = await fetch(`${BASE}/products/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  })
  if (!res.ok) throw new Error('Erro ao criar livro')
  
  const product = await res.json()
  return mapProductToBook(product)
}

export async function updateBook(id, bookData) {
  const productData = mapBookToProduct(bookData)
  
  const res = await fetch(`${BASE}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  })
  if (!res.ok) throw new Error('Erro ao atualizar livro')
  
  const product = await res.json()
  return mapProductToBook(product)
}

export async function deleteBook(id) {
  const res = await fetch(`${BASE}/products/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Erro ao deletar livro')
  return res.json()
}