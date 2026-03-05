import { postModel } from "../../Database/Models/Post.Model.js"
import jwt from "jsonwebtoken"

let listPosts = async (req, res) => {
    let posts  = await postModel.find().populate("createdBy")
    res.json({mesaage: "List Of posts", data: posts});
}


let createPost = async(req,res) => {
         let decoded = req.decoded
         req.body.createdBy = decoded._id
          let addpost  = await postModel.insertMany(req.body); 
          res.json({mesaage: "post Added", data: addpost});
}
let deletePost = async (req,res) =>{
    let id = req.params.id;
    let decoded = req.decoded

    let post = await postModel.findById(id) ;
    if(post.createdBy.equals(decoded._id)){
       let deletePost = await postModel.findByIdAndDelete(id);
         return res.json({mesaage: "post Deleted"});
    }
    res.status(422).json({mesaage: "you cannot delete this post"});
}

let myposts = async(req,res) => {
    let decoded = req.decoded
    let myposts = await postModel.find({createdBy: decoded._id})
    res.json({mesaage: "My posts", data: myposts});
}

let updatePost = async(req,res)=>{
          let id = req.params.id ;
          let decoded = req.decoded

          let post = await postModel.findById(id) ;
    if(post.createdBy.equals(decoded._id)){
         await postModel.findByIdAndUpdate(id, req.body, { new: true });
         return res.json({mesaage: "post updated"});
    }
        res.status(422).json({mesaage: "you cannot update this post"});

}

export {listPosts, createPost, deletePost, myposts , updatePost}