import express from "express"
import fs from "fs"
import path from "path"
const app=express()
const path1=path.resolve("user3.json")
let users=JSON.parse(fs.readFileSync(path1,{encoding:"utf-8"}))

app.delete("/home/:id",(req,res)=>{
let exist=users.findIndex((u)=>{
    return u.id==Number(req.params.id)
})
if(exist==-1){
    res.json({message:"user id not found"})
}
users.splice(exist,1)
fs.writeFileSync(path1,JSON.stringify(users))
res.json({message:"user id  deleted"})
}).listen(8005,()=>{
    console.log("server run on port 3000");
    
})