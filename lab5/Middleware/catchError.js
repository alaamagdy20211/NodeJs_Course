export default function catchError(fun){return(req,res)=>{
    fun(req,res).catch(err=>{
        res.status(500).json({message: "Server Error", error: err.message})     
})
}

}