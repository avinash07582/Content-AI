import { prisma } from "../utlis/prisma.js"
import bcrypt from "bcrypt";

import jwt from "jsonwebtoken"

const generateToken  = (userId,res)=>{
const token =  jwt.sign({
    userId

},
process.env.JWT_SECRET
,{expiresIn:"7d"})


res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 7 * 24 * 60 * 60 * 1000
})
}




export const createUser = async (req,res)=>{
    try {
        const {name,email,password} = req.body

if(!name.trim() || !email.trim() || !password){
    return res.status(400).json({
        success:false,
        message:"All Fields are required"
    })
}

if(password.length <8){
    return res.status(400).json({
        success:false,
        message:"Password must  be 8 charcter lonf"
    })
    
}

const normalizedEmail = email.trim().toLowerCase()


 const existingUser = await prisma.user.findUnique({
    where:{
        email:normalizedEmail
    }
 })

 if(existingUser){
     return res.status(409).json({
        success:false,
        message:"User already exist"
    })

 }

 const hassedPassword = await  bcrypt.hash(password,10)


 const user = await prisma.user.create({
    data:{
        name,
        email:normalizedEmail,
        password:hassedPassword
    },
    select:{
        id:true,
        name:true,
        email:true,
        createdAt:true
    }
 })
 generateToken(user.id,res)


 return res.status(201).json({
    success:true,
    message:"User Registered Successfully",
    user
 })



    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            success:false,
            message:"Failed to create User"
      }  )
        
        
    }
}



export const loginUser = async(req,res)=>{
    try {

        const {email,password}  = req.body

        if(!email.trim() || !password){
            return res.status(400).json({
                success:false,
                message:"Email and Password are Required"
            })
        }

       const user = await prisma.user.findUnique({
        where:{
            email:email.trim().toLowerCase()
        }
       })
if (!user) {
    return res.status(404).json({
        success: false,
        message: "Email or Password is Incorrect"
    });
}


       const isMatch = await bcrypt.compare(password,user.password)
       if (!isMatch) {
    return res.status(404).json({
        success: false,
        message: "Email or Password is Incorrect"
    });
}



generateToken(user.id,res)

return res.status(200).json({
    success:true,
    message:"Login Successfully",
    user:{
        id:user.id,
        name:user.name,
        email:user.email,
        createdAt:user.createdAt
    }
})

        
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            success:false,
            message:"Login Error"
        })
        
        
    }
}


export const logoutUser =async(req,res)=>{
    try {
        res.clearCookie("token",{
            httpOnly:true,
    secure:false,
    sameSite:"strict",
   

        })

        return res.status(200).json({
            success:true,
            message:"LogedOut Successfully"
        })
        
    } catch (error) {
         console.log(error.message);
        return res.status(500).json({
            success:false,
            message:"Logout Error"
        })
    }
}



export const getCurrentUser = async (req,res)=>{
    try {


        const user = await prisma.user.findUnique({
            where:{
                id:req.userId
            },
            select:{
                name:true,
                email:true,
                id:true,
                createdAt:true
            }

        })
        if(!user){
              return res.status(401).json({
            success:false,
            message:"User not found"
        })
        }

        return res.status(200).json({
            success:true,
            message:"User fetched successfully",
            user
        })


        
        
    } catch (error) {
          console.log(error.message);
        return res.status(500).json({
            success:false,
            message:"Unable to  find Current User"
        })
        
    }
}




