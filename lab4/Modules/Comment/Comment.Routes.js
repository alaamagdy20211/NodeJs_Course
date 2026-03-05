import express from "express"; 
import { listMyComments, createComment, deleteComment , updateComment} from "./Comment.Controller.js";
import verifyToken from "../../Middleware/verifyToken.js";

let commentRoutes = express.Router();
commentRoutes.use(verifyToken) 

commentRoutes.post("/comments", createComment);
commentRoutes.delete("/comments/:id", deleteComment);
commentRoutes.get("/mycomments", listMyComments);
commentRoutes.put("/comments/:id", updateComment);



export default commentRoutes;