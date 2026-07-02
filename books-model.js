const HttpError = require('../error/http-error')
const uuid = require('uuid').v4

let books = [
  { id: '1', title: 'Book One', author: 'Author One', quantityAvailable: 5 },
  { id: '2', title: 'Book Two', author: 'Author Two', quantityAvailable: 3 }
]


module.exports = {
  getAllBooks: () => {return books.map(book => ({ id: book.id, title: book.title }))},

  getBookById: (id) => {return books.find(book => book.id === id)},

  createBook: (book) => {

    const {title, author, quantityAvailable} = book

    const newBook = {
      id: uuid(),
      title: title,
      author: author,
      quantityAvailable: quantityAvailable
    }
    books.push(newBook)
    return newBook
  },

  updateBook: (id, updatedBook) => {
    const bookIndex = books.findIndex(book => book.id === id)

    if (bookIndex === -1) throw new HttpError(404, 'Livro não encontrado no sistema!')
    books[bookIndex] = { ...books[bookIndex], ...updatedBook }

    return books[bookIndex]
  },

  deleteBook: (id) => {
    const bookIndex = books.findIndex(book => book.id === id)

    if (bookIndex === -1) throw new HttpError(404, 'Livro não encontra no sistema!')

    const deletedBook = books[bookIndex]

    books = books.filter(book => book.id !== id)
    
    return deletedBook
  },

  loanBook: (id) =>{
    const bookIndex = books.findIndex(book => book.id === id)

    if(bookIndex === -1){
      throw new HttpError(404, 'Livro não encontrado')
    }

    if(books[bookIndex].quantityAvailable < 1){
      throw new HttpError(400, 'Livro em falta no estoque')
    }

    const ajustedBook = books[bookIndex].quantityAvailable -= 1

    return(books[bookIndex])
  },

  returedBook: (id) => {
    const bookIndex = books.findIndex(book => book.id === id)

    if(bookIndex === -1){
      throw new HttpError(404, 'Livro não encontrado')
    }

    const returnedBook = books[bookIndex].quantityAvailable += 1
    return(returnedBook)
  }
}