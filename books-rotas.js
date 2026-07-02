const express = require('express')
const authControler = require('../controler/auth-controler')
const authMiddleware = require('../middleware/auth-middleware')
const booksModel = require('../models/books-model')
const booksControler = require('../controler/books-controler')
const books = express.Router()

books.get('/books', booksControler.books)
books.get('/books/:id', booksControler.booksById)

books.post("/books", booksControler.createBook)
books.post("/books/update", booksControler.upDateBook)

books.delete("/books/delete/:id", booksControler.deleteBook)

module.exports = books