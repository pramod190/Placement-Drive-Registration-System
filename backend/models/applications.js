import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "student",
        required: true
    },
    driveId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "placementdrive",
        required: true
    },
    status: {
        type: String,
        required: true,
        default: "pending"
    }
});

export default mongoose.model("application", applicationSchema);
