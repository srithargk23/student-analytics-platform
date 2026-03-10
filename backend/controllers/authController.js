const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

// REGISTER
exports.registerUser = async (req,res)=>{

try{

const {name,email,password,role} = req.body

// check user
const userExists = await User.findOne({email})

if(userExists){
return res.status(400).json({message:"User already exists"})
}

// hash password
const hashedPassword = await bcrypt.hash(password,10)

const user = await User.create({
name,
email,
password:hashedPassword,
role
})

res.json({message:"User registered successfully"})

}catch(error){

res.status(500).json({error:error.message})

}

}


// LOGIN
exports.loginUser = async (req,res)=>{

try{

const {email,password} = req.body

const user = await User.findOne({email})

if(!user){
return res.status(400).json({message:"User not found"})
}

const isMatch = await bcrypt.compare(password,user.password)

if(!isMatch){
return res.status(400).json({message:"Invalid password"})
}

const token = jwt.sign(
{id:user._id, role:user.role},
"secret",
{expiresIn:"1d"}
)

res.json({
token,
role:user.role
})

}catch(error){

res.status(500).json({error:error.message})

}

}