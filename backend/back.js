require('dotenv').config()
const express=require('express')
const mongoose=require('mongoose')
const app=express()
const cors=require('cors')
app.use(express.json())
app.use(cors())
const loginrouter=require('./router/loginrouter')

app.use('/router',loginrouter)
const recipeRoutes = require("./router/Recipeorouter");
app.use("/recipes", recipeRoutes);



mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("connected to mongodb")
})
.catch((err)=>console.log(err))

const env=process.env
const port=env.PORT ||3002



app.use('/auth',require('./router/loginrouter'))
app.use('/protected',require('./router/protected'))


app.get('/',(req,res)=>{
    res.send("hai")
})

app.post('/',(req,res)=>{
    res.send("hellooo")
})
app.listen(env.PORT,()=>{
    console.log("server runnig",env.PORT)
})