const Movie = require("../models/Movie")



exports.addmovie = async (req,res)=>{
try{

 const movie = await Movie.create({
    name:req.body.name,
    price:req.body.price,
    description:req.body.description,
    image:req.file.path
 });

 res.status(201).json({
    message: "movies added",
    movie
 })

}catch(err){
res.status(500).json({
    message: err,
    
 })
}
}

exports.getall = async (req,res)=>{
    
    try{

        const movie = await Movie.find()
        res.status(201).json({
    message: "details of movies ",
    movie
 })

    }catch(err){
res.status(500).json({
    message: err,
    
 })
}
}

exports.getbyid = async (req,res)=>{
    
    try{

        const movie = await Movie.findById(req.params.id)

        res.status(201).json({
    message: "details of movies ",
    movie
 })

    }catch(err){
res.status(500).json({
    message: err,
    
 })
}
}