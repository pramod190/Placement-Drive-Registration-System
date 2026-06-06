import express from "express";
import protect from "../middleware/authMiddleware.js";
import { applyDrive, getStudentApplications, getMyApplications, getAllApplications, updateApplicationStatus } from "../contollers/application_cont.js";

const router = express.Router();

router.post("/apply", protect, applyDrive);
router.get("/me", protect, getMyApplications);
router.get("/getstudentapplication/:id", protect, getStudentApplications);
router.get("/all", protect, getAllApplications);
router.put("/status/:id", protect, updateApplicationStatus);

export default router;