const loans = require('../models/loan-mdel')

module.exports = {
    show: (req, res) =>{
        const loan = loans.getLoans()
        return res.json(loan)
    },

    createLoan: (req, res, next) =>{
        try {
        const {idBook, idUser} = req.body

        if(!idBook || !idUser){
            return res.status(400).json({message: 'Ids inválidos'})
        }

        const newLoan = loans.createLoan(idBook, idUser)

        if(!newLoan){
           return res.status(400).json({message: 'Erro ao criar emprestimo'})
        }

        return res.status(201).json(newLoan)
        } catch (error) {
            next(error)
        } 
    },

    returnedLoan: (req, res, next) => {
        try {
            const {idLoan, idBook} = req.body

            if(!idLoan){
            return res.status(400).json({message: 'Emprestimo não localizado'})
            }

            const loan = loans.returned(idLoan, idBook)

            if(!loan) {
                return res.status(400).json({message: 'Erro ao devolver livro'})
            }

            return res.status(200).json(loan)
        } catch (error) {
            next(error)
        }
    }
}