// steps to define express server
//load .env file contents into process.env
const express = require('express')
require('dotenv').config()
const cors = require('cors')
const router = require('./routes/router.js')
require('./database/dbConnection.js')
const path = require('path')

const app = express()

app.use(cors())
app.use(express.json())
app.use(router)
// app.use('/uploads',express.static('/uploads'))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = 4000 || process.env.PORT

app.listen(PORT, ()=>{
    console.log(`Buildex server is successfully http://localhost:${PORT}`)
})

app.get('/',(req,res)=>{
    res.status(200).send('<p>Welcome to Buildex Server .Waiting for client request....</p>')
})
app.post('/',(req,res)=>{
    res.status(200).send('Post request received')
})
