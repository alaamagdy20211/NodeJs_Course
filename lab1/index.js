const http = require("http");
const fs = require("fs")


let posts = [{id:1 , description:"hello " }
    ,
    {
id:2 , description:"hello "
    },
    {
id:3 , description:"hello "
    }
]

fs.writeFileSync("./posts.json",JSON.stringify(posts));
let postsfromfile = fs.readFileSync("./posts.json", "utf-8");
console.log(postsfromfile);

const server = http.createServer((req,res)=>{
   let id ;
    if (req.url.startsWith("/posts" )&& req.method=="GET"){
    if (req.url.includes("id=")) {
        id = req.url.split("id=")[1]; 
    }
        if(!id){
        res.setHeader("content-type","application/json") ;
        res.statusCode=200 ;
        res.end(JSON.stringify(posts));
        return;

        }
        else {
             const post = posts.find(p => p.id == id);

        if (post) {
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify(post));

        } else {
            res.statusCode = 404;
            res.end("Post not found");
        }
        }

    }
    else if (req.url=="/posts" && req.method=="POST"){
        req.on("data" ,(chunk) => {
            const newpost = JSON.parse(chunk);
            let isfound = posts.find(element=>element.id == newpost.id) ;
            if(isfound){
                res.statusCode=400 ;
                res.end("post already found");
            }
            else {
                posts.push(newpost);
                res.statusCode=200;
                res.end("new post created");
            }
           
        })
    }

    else if (req.url=="/posts" && req.method=="PUT"){
        req.on("data",(chunk)=>{
            let updatespost = JSON.parse(chunk) ;
            let isfound = posts.find(element=>element.id==updatespost.id) ;
            if(isfound){
                isfound.description = updatespost.description ;
                res.statusCode = 200 ;
                res.end("updated");
            }
            else {
                res.statusCode = 404 ;
                res.end("post not found")
            }
        })
    }
    else if (req.url=="/posts" && req.method=="DELETE"){
        req.on("data" ,(chunk)=>{
            let deletedpost = JSON.parse(chunk)
            posts = posts.filter(element=>element.id != deletedpost.id) ;
            res.statusCode= 200
            res.end("post deleted ")
        })

    }

})



server.listen(3000, (err) => {
    console.log("server is running");
    if(err){
        console.log(err);
    }
});


