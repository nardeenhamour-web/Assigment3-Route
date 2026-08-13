import espress from "express"
import fs from "fs"
import path from "path"
const app=espress()
let path1=path.resolve("user6.json")
const users=JSON.parse(fs.readFileSync(path1,{encoding:"utf-8"}))
app.get("/home6/filter",(req,res)=>{
    let minage=Number(req.query.minage)
    let result=users.filter((user)=>{
        if(user.age>=minage){
            return user;
        }
    })
    if(result.length>0){
         res.status(200).json(result)
    }else{
         res.status(404).json({message:"not found user"})
    }
}).listen(3500,()=>{
    console.log("server running on port 3000");
    
})