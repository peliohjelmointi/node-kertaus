const express = require('express') //4

const app = express() //4
     
app.set('view engine','ejs') //8  //oletuksena hakee ejs-tiedostot
                                 // views-kansiosta

const welcomeText ="Welcome!!!" // 

app.get('/', (req,res)=>{
    res.render('index',{welcome:welcomeText})//14
}) 

 

app.listen(3000,()=>{
    console.log("Serveri pyörii portissa 3000")
})  //5