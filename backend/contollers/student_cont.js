import Student from "../models/student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Register Student
const registerStudent = async (req, res) => {
    try {
        const { name, email, password, branch, cgpa } = req.body;

        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {
            return res.status(400).json({
                message: "Student already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email,
            password: hashedPassword,
            branch,
            cgpa
        });

        res.status(201).json({
            message: "Registration Successful",
            student
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

// Login Student
const loginStudent = async (req, res) => {
    try {

        const { email, password } = req.body;

        const student = await Student.findOne({ email });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const match = await bcrypt.compare(
            password,
            student.password
        );

        if (!match) {
            return res.status(400).json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            { id: student._id, role: "student", email: student.email },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
        );

        res.status(200).json({
            message: "Login Successful",
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                branch: student.branch,
                cgpa: student.cgpa
            },
            token
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};


// Update Profile
const updateStudent = async (req, res) => {
    try {

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            message: "Profile Updated",
            student
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export { registerStudent, loginStudent, updateStudent, deleteStudent };

