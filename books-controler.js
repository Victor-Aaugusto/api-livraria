const model_books = require('../models/books-model')

module.exports = {
    books: (req, res) =>{
        const books = model_books.getAllBooks()

       return res.status(200).json(books)
    },

    booksById: (req, res) =>{
        const {id} = req.params

        const book = model_books.getBookById(id)

        if(!book){
          return  res.status(404).json({message: "Livro não encontrado"})
        }

      return  res.status(200).json(book)
    },

    createBook: (req, res) =>{
        const {title, author, quantityAvailable} = req.body

        const book = {
            title: title,
            author: author,
            quantityAvailable: quantityAvailable
        }

        const newBook = model_books.createBook(book)

        if(!newBook){
          return  res.status(400).json({message: "Falha ao criar livro!"})
        }

      return res.status(201).json(newBook)
    },

    upDateBook: (req, res) => {
        const {id, title, author, quantityAvailable} = req.body

        if (typeof id !== 'string' || typeof title !== 'string' || typeof author !== 'string' || typeof quantityAvailable !== 'number') {
            return res.status(400).json({message: 'dados inválidos'})
        }

        const book = {
            title, author, quantityAvailable
        }

        const updateBook = model_books.updateBook(id, book)

        if(!updateBook){
           return res.status(400).json({message: 'Erro ao atualizar livro'})
        }

       return res.status(200).json(updateBook)
    },

    deleteBook: (req, res) =>{
        const {id} = req.params

        const deleteBooks = model_books.deleteBook(id)

        if(!deleteBooks){
          return res.status(400).json({message: "Erro ao deletar livro"})
        }

        const books = model_books.getAllBooks()

        return res.status(200).json(books)
    }
}