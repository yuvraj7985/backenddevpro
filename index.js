
require('dotenv').config()

const express = require('express')


const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello, World!')
})
app.get('/twitter', (req,res) =>{
    res.send("<h2>Hello Twitter</h2>")
})

app.get('/instagram', (req,res)=>{
    res.send("hello insta")
})

app.get('/youtube', (req,res)=>{
    res.send("<h2>Hello YouTube</h2>")
})

app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${port}`)
})