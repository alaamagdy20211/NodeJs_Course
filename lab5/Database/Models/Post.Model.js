import mongoose from "mongoose";

const postSchema = new mongoose.Schema({ 
title: String, 
content: String, 
createdBy :{
    type :mongoose.Types.ObjectId,
    ref:"User"
}
},{
    timestamps:true ,
    versionKey:false

})

export const postModel = mongoose.model("Post",postSchema);