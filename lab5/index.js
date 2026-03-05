import express from "express"
import { dbconnect } from "./Database/dbConnect.js"
import userRoutes from "./Modules/User/User.Routes.js"
import postRoutes from "./Modules/Post/Post.Routes.js"
import commentRoutes from "./Modules/Comment/Comment.Routes.js"


const app = express()
dbconnect
app.use(express.json())
app.use(userRoutes)
app.use(postRoutes)
app.use(commentRoutes)

app.listen(3000,()=>{
    console.log("server is running")
}) ;
