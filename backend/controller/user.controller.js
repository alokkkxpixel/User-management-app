const User = require("../models/user.model")

const bcrypt = require("bcrypt")

  async function userCreate(req,res) {
    
  try {
    

    const {fullName,email,password}= req.body;

     const UserExists  = await User.findOne({email})
        
         if(UserExists){
            return res.status(400).json({message:"User already exists"})
         }

     const role = req.auth.role;

   if(role !== "admin" && role !== "hr" && role !== "manager" ){
    return res.status(403).json({message:"only admin hr.manager create"})
   }


  const hashedPassword = bcrypt.hash(password,10)

    const user = await User.create({
       fullName,
       email,
       password : hashedPassword,
       role,
       createBy:req.auth._id,
      
    })

   res.status(201).json({
    message:"USser Created succesfully",
    user
   })

  } catch (err) {
    console.log(err)
  }
}

async function loginUser(req,res) {
    
  try {
    

    const {fullName,email} = req.body;

     const role = req.auth.role;

   if(role !== "admin" && role !== "hr" && role !== "manager" ){
    return res.status(403).json({message:"only admin hr.manager create"})
   }

    const user = await User.create({
       fullName,
       email,
       role,
       createBy:req.auth._id,
      
    })

   res.status(201).json({
    message:"USser Created succesfully",
    user
   })

  } catch (err) {
    console.log(err)
  }
}

async function getUser(req,res) {

    const role = req.auth.role;

    if(role !== "admin" ){
        return res.status(403).json({message:" only admin can access users"})
    }


    try {

        const users  = await User.find()

        res.status(200).json({
            message:"User list fetched successfully",
            users
        })
    


    } catch (err) {
        res.status(500).json({msg:"get user error", error:err.message})
    }
    
}


async function getUserbyRole(req,res) {

    const role  = req.auth.role;


    try{
        const users = await User.find({role:role})
        console.log("user role" , users)

        res.status(200).json(users)
    }catch(err){
        res.json({error:err.message})
    }
    
}
module.exports = {userCreate,getUser,getUserbyRole}