import express from "express";

import { createdrive, updatedrive, deletedrive, getDrives } from "../contollers/drive_cont.js";

const router=express.Router();

router.get("/list", getDrives);
router.post("/create",createdrive);
router.put("/update/:id",updatedrive);
router.delete("/delete/:id",deletedrive);

export default router;