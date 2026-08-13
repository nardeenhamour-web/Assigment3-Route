import express from "express"
import fs from "fs"
import path from "path"
const app=express()
let path1=path.resolve("users1.json")
let users=JSON.parse(fs.readFileSync(path1,{encoding:"utf-8"}))
app.get("/users",(req,res)=>{
    //read ,res file users1.json
    res.json(users)
}).listen(8000,()=>{
    console.log("server running on port 8000");
    
})