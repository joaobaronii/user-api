import express from 'express'
import { getAllUsers, getUserById, createUser, updateUser, deleteUser } from '../controller/userController.js'
import validateUser from '../middleware/inputValidation.js'

const router = express.Router()

router.get('/users', getAllUsers)
router.get('/users/:id', getUserById)
router.post('/users', validateUser, createUser)
router.put('/users/:id', validateUser, updateUser)
router.delete('/users/:id', deleteUser)

export default router
