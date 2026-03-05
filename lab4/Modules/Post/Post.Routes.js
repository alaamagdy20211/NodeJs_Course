import express from "express"; 
import { listPosts, createPost, deletePost, myposts , updatePost} from "./Post.Controller.js";
import verifyToken from "../../Middleware/verifyToken.js";

let postRoutes = express.Router();
postRoutes.use(verifyToken) 

postRoutes.get("/posts", listPosts);
postRoutes.post("/posts", createPost);
postRoutes.delete("/posts/:id", deletePost);
postRoutes.get("/myposts", myposts);
postRoutes.put("/posts/:id", updatePost);



export default postRoutes;