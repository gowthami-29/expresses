import express from "express"
import fs from "fs"
import rateLimitier from "../middleware/ratelimiter.middleware.js"
import validateTodo from "../middleware/validateTodo.middleware.js"
const router =express.Router();
const db_path="./src/db.json"
const readDB=()=>
    JSON.parse(fs.readFileSync(db_path,"utf-8"))
const writeDB=(data)=>
    fs.writeFileSync(db_path,JSON.stringify(data,null,2))
router.post('/add',validateTodo,(req,res)=>{
    const db=readDB()
    const newTodo={
        id:Date.now(),title:req.body.title
    }
    db.todos.push(newTodo)
    writeDB(db)
    res.status(201).json(newTodo)
})
router.get('/',rateLimitier,(req,res)=>{
    const db=readDB()
    res.json(db)
})
router.get('/:todoId',(req,res)=>{
    const db =readDB()
    const todo=db.todos.find((t)=>t.id==req.params.id)
    if(!todo){
        return res.status(404).json({error:"todo not found"})
    }
    res.json(todo)
})
router.put("/update/>todoId",(req,res)=>{
    const db=readDB()
    const index=db.todos.findIndex((t)=>t.id===req.params.id)
    if(index===-1){
        return res.status(404).json({error:"todo not found"})
    }
    db.todos[index]={
        ...db.todos[index],
        ...req.body
    }
    writeDB(db)
    res.json(db.todos[index])
})
router.delete("/delete/:todoId",(req,res)=>{
    const db=readDB()
    const filtered=db.todos.filter((t)=>t.id!=req.params.todoId)
    if(filtered.length===db.todos.length){
        return res.status(404).json({error:"todo not found"})
    }
    db.todos= filtered;
    writeDB(db);
    res.json({message:"todo deleted sucessfully"})
})
export default router;