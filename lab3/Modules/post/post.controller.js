import { postModel } from "../../Database/Models/post.model.js";

const getPosts = async (req,res) => {

    let posts = await postModel.find()
    res.json({message: "List Of posts", data: posts})

}

const createPost =  async(req,res) => {
    let newpost = await postModel.insertMany(req.body)
    res.status(201).json({message: "post Created", data: newpost})
}


const updatePost = async(req, res) => {
    let id = req.params.id
    let updatepost = await postModel.findByIdAndUpdate(id, req.body, {new: true})
    res.status(200).json({message: "post Updated", data: updatepost})
}

const deletePost = async (req, res) => {
    let id = req.params.id
    let deletedpost = await postModel.findByIdAndDelete(id)
    res.status(200).json({message: "post Deleted"})
}

export {getPosts, createPost, updatePost, deletePost}