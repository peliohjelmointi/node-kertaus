const express = require('express') //4
const {port,HelloWorld} = require('./config')
const EventEmitter = require('events')

const app = express() //4
const myEmitter = new EventEmitter()

//event listeners
myEmitter.on('tiedonhaku', ()=>{
    console.log("tiedonhaku-event laukaistiin")
})

app.set('view engine','ejs') //8  //oletuksena hakee ejs-tiedostot
                                 // views-kansiosta
const welcomeText ="Welcome!!!" // 

app.get('/', (req,res)=>{
    res.render('index',{welcome:welcomeText})//14
}) 

app.get('/hakukone',(req,res)=>{
    myEmitter.emit('tiedonhaku') //laukaistaan tiedonhaku-niminen event
    res.redirect('https://www.google.com')
})



app.listen(port,()=>{
    console.log(`Serveri pyörii portissa ${port}`)
})  //5