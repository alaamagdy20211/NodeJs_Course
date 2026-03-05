import express from 'express'
import path from 'path';
import { fileURLToPath } from 'url';



const app = express();
let comments = [
    {id:1 , author:"alaa " , body:"nicee"},
    {id:2 , author:"esraa " , body:"very good"}
] 
app.listen(3000 , ()=>{
    console.log("server running");
})
app.use(express.json());


app.get("/home" , (req , res)=>{
    const filepath = fileURLToPath(import.meta.url);
    const dirpath = path.dirname(filepath);
    res.sendFile(path.join(dirpath , "index.html"));
})

app.get("/comments", (req, res) => {
    res.json(comments);
});

app.get("/comments/:id",(req,res)=>{

    const id = req.params.id ;
        let foundcomment = comments.find(comment=>comment.id==id);
        if(foundcomment)
        res.json(foundcomment);
    else{
        res.send("comment not found");
    }
    
})

app.post("/comments" , (req , res)=>{
    req.body.id = comments[comments.length-1].id+1 ;
    comments.push(req.body);
    res.status(201).send("new comment added") ;
})

app.put("/comments/:id",(req,res)=>{
    const id = req.params.id ;
    let foundcomment = comments.find(comment=>comment.id==id);
    if(foundcomment){
        foundcomment.author = req.body.author ;
        foundcomment.body = req.body.body ;
        res.status(200).send("comment updated");
    }else {
             res.status(404).send("comment not found");
   
    }

})

app.delete("/comments/:id" , (req , res)=>{
    const id = req.params.id ;
    let isfound = comments.find(comment=>comment.id==id);
    if(isfound){
    comments = comments.filter(comment=>comment.id!= id);
    res.status(200).send("comment deleted ")
    }
    else{
        res.status(404).send("comment not found");

    }

})
