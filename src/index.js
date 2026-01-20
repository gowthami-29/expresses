import express from "express"
import todoRouter from "./routes/todos.routes.js"
import loggerMiddleware from "./middleware/logger.middleware.js"
const app =express()
app.use(express.json())
app.use(loggerMiddleware)
app.use("/todos",todoRouter)
app.listen(3000,(req,res)=>{
    console.log("server is running on https://localhost:3000")
})