const express = require('express');
const app = express()
const dbConnect = require('./db/db');
const dotenv = require('dotenv').config()
const cookieParser = require('cookie-parser');
const cors = require('cors');
dbConnect()
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin:"*",
    methods:["GET","POST","PUT","DELETE"],
    credentials:true}
));


app.get('/',(req,res)=>{

res.json("Api running ")
})


const authRoutes = require('./routes/auth.routes')


app.use('/api/auth',authRoutes)


app.listen(3000,()=>{
    console.log("server running")
})