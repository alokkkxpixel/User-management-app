const authModel = require("../models/auth.model")
const jwt = require("jsonwebtoken")

module.exports = async function authMiddleware(req,res,next) {
    
    const token = req.cookies.token || req.header("Authorization").split(" ")[1]
 
    if(!token){
        return res.status(401).json({message:"Unauthorized token isrequired"})
    }

    try {
        
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
 
        const auth = await authModel.findById(decoded._id)
        

        if(!auth){
            return res.status(401).json({message:"Unauthorized invalid token"})

        }

      console.log("role",  auth.role)
        req.auth = auth
 
        next()
    } catch (err) {
        res.status(500).json({msg:"middleware error", error:err.message})
    }
}