const users = require('../models/userModel');
const jwt = require('jsonwebtoken')
require('../models/userModel.js')
// User register
exports.registerController = async (req, res) => {
    console.log('inside register controller');
    console.log(req.body);    

    const { username, email, password, github, linkedin } = req.body
    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
            res.status(406).json("This email is already registered")
        }else{
            const newUser = new users({
                username,email,password,github:"",linkedin:"",profilePic:""
                })
                await newUser.save()
                res.status(200).json(newUser)
        }
    }catch(err){
        res.status(401).json(err)
    }

    res.status(200).json('Register request received');
};
// User login
exports.loginController = async (req, res) =>{
    console.log('Inside login controller');
    const {email,password} = req.body
    console.log(`Email: ${email}, Password: ${password}`);
    try{
        const existingUser = await users.findOne({email:email,password:password})
        if (existingUser){
            //Token generate
            const token = jwt.sign({userId:existingUser._id},process.env.JWTPASSWORD)
            res.status(200).json({
                user:existingUser,token:token
            })
        }else{
            res.status(406).json("Invalid email or password")
        }
    }catch(err){
        console.log(err);
        res.status(401).json("Internal server error");
    } 
}
// Update user profile
exports.editUserController = async (req,res) =>{
    console.log('inside edit user');
    const {username,email,password,github,linkedin,profilePic} = req.body
    const uploadProfilePic = req.file?req.file.filename : profilePic
    const userId = req.userId
    try{
        const updatedUser = await users.findByIdAndUpdate({_id:userId},{username,email,password,github,linkedin,profilePic:uploadProfilePic},{new:true})
        await updatedUser.save()
        res.status(200).json(updatedUser)
    }catch(err){
        res.status(401).json(err)
    }
}