import express from 'express';
import mongoose from 'mongoose';
const app=express();
const port=9999;
app.use(express.json())
app.get('/',(req,res)=>{
    res.send("this is home page")
})













app.listen(port,(req,res)=>{
    console.log(`server is running on ${port}`);
    
})