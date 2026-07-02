const express = require('express')
const loans = require('../controler/laoan-controler')
const authMiddleware = require('../middleware/auth-middleware')
const loans_routes = express.Router()


loans_routes.get('/loans', loans.show)
loans_routes.post('/loans', authMiddleware.autenticated, loans.createLoan)
loans_routes.post('/loans/returned', loans.returnedLoan)

module.exports = loans_routes