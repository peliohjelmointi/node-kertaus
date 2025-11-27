const express = require('express') //4
const {port,HelloWorld} = require('./config')

const app = express() //4
     
app.set('view engine','ejs') //8  //oletuksena hakee ejs-tiedostot
                                 // views-kansiosta
const welcomeText ="Welcome!!!" // 

HelloWorld()

app.get('/', (req,res)=>{
    res.render('index',{welcome:welcomeText})//14
}) 

 
app.listen(port,()=>{
    console.log(`Serveri pyörii portissa ${port}`)
})  //5