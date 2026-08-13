import express from "express"
import fs from "fs"
import path from "path"
const app=express()
let path1=path.resolve("users.json")
console.log(path1);

let users=JSON.parse(fs.readFileSync(path1,{encoding:"utf-8"}))
app.post("/user",express.json(),(req,res)=>{

    let exists=users.find((user)=>{
        let inputemail=String(req.body.email)
         return user.email==inputemail;
    })
    if (!exists) {
        
        users.push(req.body)
        fs.writeFileSync(path1,JSON.stringify(users))
        //console.log(users);
        
        return res.json({message:"user add sucessfully"})
        
    }else{
        
        return res.json({message:"user already exist"})
    }
    
    
}).listen(4500,()=>{
    console.log("server running on port 8008");
    
})