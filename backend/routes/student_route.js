import express from "express";
import { registerStudent, loginStudent, updateStudent, deleteStudent } from "../contollers/student_cont.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.put("/update/:id", protect, updateStudent);
router.delete("/delete/:id", protect, deleteStudent);

export default router;