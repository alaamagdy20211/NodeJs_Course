import express from "express";
import { listUsers, signin, signup ,verifyEmail} from "./User.Controller.js";
import checkEmail from "../../Middleware/checkEmail.js";
import hashPassword from "../../Middleware/hashPassword.js";
import validationMiddelware from "../../Middleware/validationMiddelware.js";

let userRoutes = express.Router();

userRoutes.get("/users", listUsers);
userRoutes.post("/signup",validationMiddelware,checkEmail,hashPassword, signup);
userRoutes.post("/signin",validationMiddelware,checkEmail, signin)
userRoutes.get("/verify/:email", verifyEmail)

export default userRoutes
