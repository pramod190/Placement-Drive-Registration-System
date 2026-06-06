import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import studentRouter from "./routes/student_route.js";
import adminRouter from "./routes/admin_route.js";
import driveRouter from "./routes/drive_route.js";
import applicationRouter from "./routes/application_route.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, "..", "frontend")));
app.use("/api/student", studentRouter);
app.use("/api/admin", adminRouter);
app.use("/api/drive", driveRouter);
app.use("/api/application", applicationRouter);

app.get("/",(req,res)=>{
    res.send("Dive into the world of MERN Stack")
})

mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/placementportal")
.then(()=>console.log("Connected to MongoDB"))
.catch((err)=>console.log("Error connecting to MongoDB:",err))

app.get("/api",(req,res)=>{
    res.send("Welcome to the Placement Portal Backend")
})

app.use('/api', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'API route not found'
    });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, "..", "frontend", "home.html"));
});

app.get('', (req, res) => {
    res.sendFile(path.join(__dirname, "..", "frontend", "home.html"));
});

const port = process.env.PORT || 5000;
app.listen(port,()=>{
    console.log(`Backend Server is Running on port http://localhost:${port}`);
})
