import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({ 
content: String, 
user :{
    type :mongoose.Types.ObjectId,
    ref:"User"
},
post :{
    type :mongoose.Types.ObjectId,
    ref:"Post"
}
},{
    timestamps:true ,
    versionKey:false

})

export const commentModel = mongoose.model("Comment",commentSchema);