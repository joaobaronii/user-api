import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import pool from './config/db.js'
import userRoutes from './routes/userRoutes.js'
import errorHandling from './middleware/errorHandler.js'
import createUserTable from './data/createUserTable.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())

app.use(cors())

app.use('/api', userRoutes)

app.use(errorHandling)

createUserTable()

// teste de conexão
app.get('/', async(req, res) => {
    const result = await pool.query("SELECT current_database()")
    res.send("Connected to database: " + result.rows[0].current_database)
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})
