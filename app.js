import express from 'express'
import route from './routes/route.js'
import connectDB from './db/connectdb.js'
const app = express()
const port = 8080

const DATABASE_URL = process.env.DATABASE_URL||'mongodb://localhost:27017/'

//connection database
connectDB(DATABASE_URL)

//for body parser
app.use(express.json())

//route 
app.use("/",route)

app.listen(port, ()=>{
    console.log("The server is listening at port : ",port)
})