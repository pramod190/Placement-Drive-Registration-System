import Admin from "../models/admin.js";
import Student from "../models/student.js";
import PlacementDrive from "../models/placement_drive.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//Admin register
export const adminRegister = async (req, res) => {
    try {

        const { username, password } = req.body;

        const existingAdmin = await Admin.findOne({
            username
        });

        if (existingAdmin) {
            return res.status(400).json({
                success: false,
                message: "Admin already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(
            password,
            10
        );

        const admin = await Admin.create({
            username,
            password: hashedPassword
        });

        res.status(201).json({
            success: true,
            message: "Admin Registered Successfully",
            admin
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin Login
export const adminLogin = async (req, res) => {
    try {
        const { username, password } = req.body;

        const admin = await Admin.findOne({ username });

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            { id: admin._id, role: "admin", username: admin.username },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            admin: {
                id: admin._id,
                username: admin.username
            },
            token
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Create Placement Drive
export const createDrive = async (req, res) => {
    try {

        const drive = await PlacementDrive.create(req.body);

        res.status(201).json({
            success: true,
            message: "Placement Drive Created Successfully",
            drive
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Placement Drive
export const updateDrive = async (req, res) => {
    try {

        const drive = await PlacementDrive.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!drive) {
            return res.status(404).json({
                success: false,
                message: "Drive not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Drive Updated Successfully",
            drive
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Placement Drive
export const deleteDrive = async (req, res) => {
    try {

        const drive = await PlacementDrive.findByIdAndDelete(
            req.params.id
        );

        if (!drive) {
            return res.status(404).json({
                success: false,
                message: "Drive not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Drive Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// View All Students
export const viewStudents = async (req, res) => {
    try {

        const students = await Student.find().select("-password");

        res.status(200).json({
            success: true,
            count: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};