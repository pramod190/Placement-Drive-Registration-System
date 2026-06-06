import mongoose from "mongoose";

const studentSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    branch:{type:String,required:true},
    cgpa:{type:Number,required:true}
})

export default mongoose.model("student",studentSchema)