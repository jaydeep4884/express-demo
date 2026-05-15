require('dotenv').config()

const express = require('express')
const app = express()
const port = 10000

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/login', (req, res) => {
    res.send(`You are on Login Routes runs on  ${port}!`)
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
