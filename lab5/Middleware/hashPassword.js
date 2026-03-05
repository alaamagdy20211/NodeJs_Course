import userModel from "../Database/Models/User.Model.js";

import bcrypt from "bcrypt"

let hashPassword = (req,res,next)=>{
req.body.password = bcrypt.hashSync(req.body.password,8)
next();
}
export default hashPassword