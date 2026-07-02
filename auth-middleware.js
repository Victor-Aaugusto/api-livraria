const jwt = require('jsonwebtoken')
const usersModel = require('../models/users-model')

module.exports = {
    autenticated: (req, res, next) =>{
        const header = req.headers.authorization
        console.log(header)
        if(!header){
           return res.status(400).json({message: 'Usuário não autenticado'})
        }

        const token = header.split(' ')[1]
        console.log(token)
        if(!token) return res.status(401).json({message: 'Token inválido 1'})

        try {
            const {id} = jwt.verify(token, process.env.JWT_KEY)

            if(!id) return res.status(404).json({message: 'Id não localizado'})

            const user = usersModel.getUserById(id)

            if(!user) return res.status(404).json({message: 'Usário não localizado'})

            req.user = user
            next()

        } catch (error) {
            console.log(error.message)
           return res.status(401).json({message: 'token inválido 2'})
        }
    }
}