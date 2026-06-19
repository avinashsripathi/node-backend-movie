const express = require('express');
const app = express()
const Movie = require('./models/Movie')
const connectdb = require('./config/db')
const movieRoute = require("./router/movieRoute")
const authroute = require('./router/authRouter');
const { register } = require('./controller/authController');
//middleware
app.use(express.json())


connectdb()

app.use("/api/v1",movieRoute)
app.use("/auth",authroute)


app.get("/",(req,res)=>{
   res.send("server is working ")
})


//create data


//get all the data
app.get("/get/movies")




//update th data
app.put("/update/movies/:id",async (req,res)=>{
    
    try{

        const movie = await Movie.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
              new: true,
            runValidators: true,
            }
        )

        res.status(201).json({
    message: "details of movies ",
    movie
 })

    }catch(err){
res.status(500).json({
    message: err,
    
 })
}
})

app.delete("/del/movies/:id",async (req,res)=>{
    
    try{

        const movie = await Movie.findByIdAndDelete(req.params.id)
        res.status(201).json({
    message: " deleted ",
   
 })

    }catch(err){
res.status(500).json({
    message: err,
    
 })
}
})





app.listen(3002,()=>{
    console.log("server .started")
})