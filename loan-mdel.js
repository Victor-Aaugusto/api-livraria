const uuid = require('uuid').v4
const HttpError = require('../error/http-error')
const books = require('./books-model')

let loans = [
    {id: "1", idBook: "1", idUser: "1", dataLoan: "2026-07-01", returnData: "2026-06-14", returned: false, late: false}
]

module.exports ={
    getLoans: () =>{
        return loans
    },

    getLoanId: (id) => {
        const loan = loans.find(book => book.id === id)
        return loan
    },

    createLoan: (idBook, idUser,) =>{

        books.loanBook(idBook)

        const dataLoan = new Date()
        const returnData = new Date(dataLoan)
        returnData.setDate(dataLoan.getDate() + 14)

        const loan ={
            id: uuid(),
            idBook: idBook,
            idUser: idUser,
            dataLoan: dataLoan,
            returnData: returnData,
            returned: false,
            late: false
        }
    
        loans.push(loan)

        return(loan)
    },

    returned: (idLoan, idBook) =>{
        const loanIndex = loans.findIndex(loan => loan.id === idLoan)

        const dateToday = new Date()

        if(loanIndex === -1) throw new HttpError(404, 'Emprestimo não localizado!')

        const bookLoan = loans[loanIndex]

        const isLate = new Date(bookLoan.returnData).getTime() < dateToday.getTime()

        if(isLate){
            loans[loanIndex].late = isLate
        } else {
            loans[loanIndex].late = false
        }

        books.returedBook(bookLoan.idBook)

        loans[loanIndex].returned = true

        return loans[loanIndex]
    }
}