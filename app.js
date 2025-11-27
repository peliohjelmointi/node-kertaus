const express = require('express') //4

const app = express() //4
            
app.get('/', (req,res)=>{
    res.send("Welcome to my page")
}) //7

app.listen(3000,()=>{
    console.log("Serveri pyörii portissa 3000")
})  //5