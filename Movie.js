const mongoose = require("mongoose")

const Movieschema = new mongoose.Schema({

    name:{
        type:String,
    },
    collection:{
        type:Number
    },
    verdict:{
        type:String,
    },
    image:{
        type:String
    }

    
})

module.exports = mongoose.model("Movie",Movieschema)
