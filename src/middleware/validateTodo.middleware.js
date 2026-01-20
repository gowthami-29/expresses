const validateTodo=(req,res,next)=>{
    const keys =Object.keys(req.body);
    if(!req.body.title){
        return res.status(400).json({
  "error": "Invalid request body. Only 'title' is allowed"
}
)
    }
    if(keys.length!==1 || !keys.includes("title")){
        return res.status(400).json({
            error:"invalid request body. only 'title' is allowed"
        })
    }
    next()
}
export default validateTodo;