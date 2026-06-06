import express from "express";
import protect from "../middleware/authMiddleware.js";

import { adminRegister, adminLogin, createDrive, updateDrive, deleteDrive, viewStudents } from "../contollers/admin_cont.js";

const router=express.Router();

router.post("/adminRegister",adminRegister)
router.post("/adminlogin",adminLogin)
router.post("/createdrive",protect,createDrive)
router.put("/updatedrive/:id",protect,updateDrive)
router.delete("/deletedrive/:id",protect,deleteDrive)
router.get("/getstudents",protect,viewStudents)

export default router;