import mongoose from "mongoose";


export const dbconnect = mongoose.connect("mongodb://127.0.0.1:27017/lab4").then(()=>{
    console.log("Database connected");
}).catch((err)=>{
    console.log(err);
})