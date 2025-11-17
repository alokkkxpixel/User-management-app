const express = require('express');

const router = express.Router()

const {authRegister,authlogin} = require("../controller/auth.controller");
const authMiddleware = require('../middleware/authMiddleware');
const {userCreate, getUser, getUserbyRole}   =require("../controller/user.controller")


router.post("/register",authRegister)


router.post("/login", authlogin)


router.post("/create/user", authMiddleware, userCreate)


router.get("/user",authMiddleware, getUser)
router.get("/getusersbyrole",authMiddleware, getUserbyRole)
module.exports  = router