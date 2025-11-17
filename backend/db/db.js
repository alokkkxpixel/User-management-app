const mongoose = require("mongoose")

function dbConnect(){


    mongoose.connect("mongodb://127.0.0.1:27017/test-interview").then(()=>{
        console.log("mongo db connected")
    }).catch((err)=>{
        console.log(err)
    })
}


module.exports = dbConnect