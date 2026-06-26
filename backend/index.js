import monogoose from "mongoose"
import express from "express"
import cors from "cors"
import { Employee } from "./models/employee.js"




monogoose.connect('mongodb://localhost:27017/EMS')
.then(()=>{console.log("mongoDB connected successfully")})
.catch((error)=>{console.log("connected failed",error)})


const server=express();
server.use(express.json());


server.use(cors({origin:"http://localhost:5173"}))

server.listen(5000,()=>{console.log("server started at port 5000")})

server.post("/addEmp",async(req,res)=>{
    try{
    const{name,age,designation,salary}=req.body
    console.log(name,age,designation,salary)
    const exist=await Employee.findOne({name:name})
    if(exist){
        return res.status(400).json({Message:"Employee already registered"})
    }
    const newemp=new Employee({
        name:name,
        age:age,
        designation:designation,
        salary:salary
    })
    await newemp.save();
    return res.status(200).json({message:"Employee saved"})
    }
    catch(e){
        console.log(e)
        return res.status(500).json({message:"server error"})
    }
});
server.get("/getEmp",async(req,res)=>{
    try{
const allemployee=await Employee.find()
return res.status(200).json({message:"Employee saved",Employee:allemployee})
    }
    catch(e){
        console.log(e)
        
    }
    })

    server.get("/getempetails/:id",async(req,res)=>{
        try{
            const id=req.params.id
            console.log("hit",id)
            const details=await Employee.findById(id)
            return res.status(200).json({Message:"success",details})
        }
        catch(e){
            console.log(e)
            return res.status(500).json({message:"server error"})
        }
    })
    server.put("/updateemployee/:id",async(req,res)=>{
        try{

            console.log(req.body);
            console.log(req.params.id);
             const{name,age,designation,salary}=req.body  
             const id=req.params.id
             if(!id||!name||!age||!designation||!salary){
            return res.status(400).json({message:"not found"})
             }
            const update=await Employee.findByIdAndUpdate(id,{name:name,age:age,designation:designation,salary:salary
             })
             return res.status(200).json({Message:"saved"})
        } 
        catch{
            console.log(e)
             return res.status(500).json({message:"server error"})
        }
    })
server.delete("/deleteemployee/:id",async(req,res)=>{
    try{
         const id=req.params.id
       console.log("hit",id);
       const deleteemployee=await Employee.findByIdAndDelete(id)
       return res.status(200).json({message:"deleted"})
    }
    catch(e){
        console.log(e)
        return res.status(500).json({message:"server error"})
        
    }
})