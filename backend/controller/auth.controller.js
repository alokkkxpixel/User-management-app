const authModel = require("../models/auth.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function authRegister(req, res) {
  try {
    const { fullName, email, password, role } = req.body;
     const authExists  = await authModel.findOne({email})
    
     if(authExists){
        return res.status(400).json({message:"User already exists"})
     }
    const hashedPassword = await bcrypt.hash(password, 10);

    const auth = await authModel.create({
      fullName,
      email,
      password: hashedPassword,
      role,
    });


      const token = jwt.sign({ _id: auth._id , role:auth.role}, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(201).json({
      message: "User registered successfully",
      token,
      auth,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function authlogin(req, res) {
  try {
    const { email, password, role } = req.body;
    const auth = await authModel.findOne({ email });

    if (!auth) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, auth.password);

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ _id: auth._id , role:auth.role}, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
      message: "Login successful",
      token,
      auth,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { authRegister, authlogin };