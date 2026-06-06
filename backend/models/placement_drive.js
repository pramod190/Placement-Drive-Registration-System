import mongoose from "mongoose";

const placementdriveSchema=new mongoose.Schema({
    companyname:{type:String,required:true},
    role:{type:String,required:true},
    package:{type:Number,required:true},
    location:{type:String,required:true},
    eligiblecgpa:{type:Number,required:true},
    drivedate:{type:String,required:true}

})

export default mongoose.model("placementdrive",placementdriveSchema);