const mongoose = require("mongoose")

const connectDb = async()=>{
    try{
       await mongoose.connect("mongodb://tarunngoli_db_user:26082006@ac-wlxegnu-shard-00-00.xwxalos.mongodb.net:27017,ac-wlxegnu-shard-00-01.xwxalos.mongodb.net:27017,ac-wlxegnu-shard-00-02.xwxalos.mongodb.net:27017/?ssl=true&replicaSet=atlas-9jt9so-shard-0&authSource=admin&appName=Cluster0")
         console.log("db connected")

    }catch(err){
        console.log(err)
    }
}

module.exports = connectDb;

