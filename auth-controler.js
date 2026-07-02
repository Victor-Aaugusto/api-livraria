const usersModel = require("../models/users-model")
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

module.exports = {
    // post /register
    register: (req, res ) => {
        const {name, email, password} = req.body

        if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).json({ message: 'Todos os campos são obrigatórios' })
    }

        const existsUser = usersModel.getUserByEmail(email) 

        if(existsUser){
            return res.status(400).json({message: 'email ja cadastrado'})
        }

        const newUser = usersModel.createUser(name, email, password)

        return res.status(201).json({...newUser, password: undefined})
    },
    // post /login
    login: (req, res) =>{
        const {email, password} = req.body

        if ( typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).json({ message: 'Email ou senha inválidos' })
        }

        const user = usersModel.getUserByEmail(email)

        if(!user){
            return res.status(400).json({ message: 'Email não encontrado' })
        }

        const validPassword = bcrypt.compareSync(password, user.password)

        if(!validPassword) {
            return res.status(400).json({ message: 'Email ou senha não localizados' })
        }

        const payLoad = {id: user.id, name: user.name, email: user.email}

        const token = jwt.sign(payLoad, process.env.JWT_KEY)



       return res.status(200).json({user: payLoad, token: token})
}
}