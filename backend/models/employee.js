import mongoose, { Schema } from "mongoose";
import { type } from "node:os";
const employeeschema=new Schema({
    name:{
        type:String,
        required:true,
    },
    age:{
        type:Number,
        required:true,
    },
    designation:{
        type:String,
        required:true,
    },
    salary:{
        type:Number,
        required:true,
    }
},
{
    timestamps:true
})

const Employee=mongoose.model("Employee",employeeschema);
export{Employee}