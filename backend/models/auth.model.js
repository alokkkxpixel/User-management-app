
const mongoose = require("mongoose")

 const authScehma = new mongoose.Schema({

    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
       required:true,
       unique:true
    },
   
    password:{
        type:String,
        required:true
    },

    role:{
        type:String,
        default:"admin"
    },

    isActive:{
        type:Boolean,
        default:true
    }


 })

 module.exports = mongoose.model("auth", authScehma)