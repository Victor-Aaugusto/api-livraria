const express = require('express')
const authControler = require('../controler/auth-controler')
const authMiddleware = require('../middleware/auth-middleware')
const auth_rotas = express.Router()

auth_rotas.post('/register', authControler.register)
auth_rotas.post('/login', authControler.login)

auth_rotas.get('/auth/dashboard', authMiddleware.autenticated, (req, res) => {
    res.json({message: 'teste'})
})

module.exports = auth_rotas