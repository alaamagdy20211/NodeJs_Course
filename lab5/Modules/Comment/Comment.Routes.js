import express from "express"; 
import { listMyComments, createComment, deleteComment , updateComment} from "./Comment.Controller.js";
import verifyToken from "../../Middleware/verifyToken.js";
import validationMiddelware_comment from "../../Middleware/validationMiddleware_comment.js";
let commentRoutes = express.Router();
commentRoutes.use(verifyToken) 

commentRoutes.post("/comments",validationMiddelware_comment , createComment);
commentRoutes.delete("/comments/:id", deleteComment);
commentRoutes.get("/mycomments", listMyComments);
commentRoutes.put("/comments/:id", updateComment);



export default commentRoutes;