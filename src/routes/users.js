import express from 'express'
import UsersControllers from '../controllers/users.js'

const userRouter = express.Router()

const usersControllers = new UsersControllers()

userRouter.get('/', async (req, res) => {
    const { body, success, statusCode } = await usersControllers.getUsers()

    res.status(statusCode).send({ body, success, statusCode })
})

userRouter.delete('/:id', async (req, res) => {
    const { body, success, statusCode } = await usersControllers.deleteUser(req.params.id)

    res.status(statusCode).send({ body, success, statusCode })
})

userRouter.put('/:id', async (req, res) => {
    const { body, success, statusCode } = await usersControllers.updateUser(req.params.id, req.body)

    res.status(statusCode).send({ body, success, statusCode })
})

export default userRouter