import express from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
const app=express();
const port=9999;
const limiter=rateLimit({
    windowMs:10*1000,
    max:10,
    message:"to many requests"
})
app.use(express.json())
const dbconnect=async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/jai")
        console.log("connected")
    }catch{
        console.log("error in connection")
    }
}
dbconnect();
const dbschema=mongoose.Schema({
    username:{type:String,required:true},
    password:{type:String,required:true}
})
const dbmodel=mongoose.model("student",dbschema);
app.post('/login',limiter,async(req,res)=>{
    try{
        const Ruser=await dbmodel.findOne({
            username:req.body.username
        })
        if(!Ruser){
           return res.json({
            message:"wrong username"
           })
        }
        const pass=await bcrypt.compare(req.body.password,Ruser.password)
        if(!pass){
            return res.json({
                message:"wrong password"
            })
        }
        return res.json({
            message:"login success"
        })
    }catch{
     return res.json({
            message:"login fail"
        })
    }
})
app.post('/register',async(req,res)=>{
try
{
     const Ruser=await dbmodel.findOne({
        username:req.body.username
     })
     if(Ruser){
        return res.json({
            message:"username existed"
        })
     }
     const hasspassword=await bcrypt.hash(req.body.password,10)
     await dbmodel.create({
        username:req.body.username,
        password:hasspassword
     })
     return res.json({
        messahe:"ok"
     })
}
catch(error){
  return res.json({
    message:error
  })
}
})
app.listen(port,()=>{
    console.log("server is running"+port);
})