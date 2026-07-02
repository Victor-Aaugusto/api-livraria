require('dotenv').config()
const express = require('express')
const auth_rotas = require('./rotas/auth-rotas')
const books_rotas = require('./rotas/books-rotas')
const loans_rotas = require('./rotas/loans-rotas')
const errorMiddleware = require('./middleware/error-middleware')

const app = express()

app.use(express.json())

app.use("/auth", auth_rotas)
app.use("/api", books_rotas)
app.use("/books", loans_rotas)


app.use(errorMiddleware)

const PORT = process.env.PORT || 3000

app.listen(PORT, () =>{
    console.log('Servidor iniciado!')
})