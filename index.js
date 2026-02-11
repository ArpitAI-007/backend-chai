require('dotenv').config()
// console.log(process.env)


// console.log("Now i am learning backend development\n");
const express = require('express')

const app = express()
const port = 4000
// If there is a port defined in an env file than this port number doesn't matters
  
app.get('/', (req, res) => {
  res.send('Hello World!! My name is Arpit Pathak')
  
})
app.get('/arpit', (req,res) => {
    res.send("Now i am creating a different route")
}) 

app.get('/login' , (req,res) => {
    res.send("<h1><marquee>You have successfully LoggedIn into animeworld Daatebayoo..!!</marquee></h1>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})

// app.listen(process.env.PORT, () =>{
//     console.log(`We are currently listening through port number ${port}`);
    
// })




