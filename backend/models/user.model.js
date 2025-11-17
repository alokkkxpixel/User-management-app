
const mongoose = require("mongoose")
const { create } = require("./auth.model")

 const userScehma = new mongoose.Schema({

    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true

    },
   
    role:{
        type:String,
        enum:["hr","user", "manager"],
        default:"user"
    },
    createBy:{

        type:mongoose.Schema.Types.ObjectId,
        ref:"auth",
        // required:true
    }
   
    
 })

 module.exports = mongoose.model("User", userScehma)