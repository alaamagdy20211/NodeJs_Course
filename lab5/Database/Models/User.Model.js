import mongoose  from "mongoose";

export const userSchema = new mongoose.Schema({
     name:{
        type:String ,
        minlength:3 ,
        maxlength:30 
     },
     email:{
        type:String ,
        required:true
     },
       password: {
        type: String,
        required: true 
    },
        isConfirmed: {
        type: Boolean,
        default: false
    },
     age:{
        type:Number ,
        min:10 ,
        max:100
     },
     role:{
        type:String ,
        enum:["user","admin"],
        default:"user"
     }

    },{
    timestamps:true ,
    versioKey:false
    

})

const userModel = mongoose.model("User",userSchema)
export default userModel