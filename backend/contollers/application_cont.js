import Application from "../models/applications.js";

// Apply for Drive
export const applyDrive = async (req, res) => {
    try {

        if (req.user?.role !== "student") {
            return res.status(403).json({
                success: false,
                message: "Only students can apply for drives"
            });
        }

        const driveId = req.body.driveId;
        const studentId = req.user.id;

        if (!studentId || !driveId) {
            return res.status(400).json({
                success: false,
                message: "Student ID and drive ID are required"
            });
        }

        const existingApplication = await Application.findOne({
            studentId,
            driveId
        });

        if (existingApplication) {
            return res.status(400).json({
                success: false,
                message: "Already applied to this drive"
            });
        }

        const application = await Application.create({
            studentId,
            driveId
        });

        res.status(201).json({
            success: true,
            message: "Applied Successfully",
            application
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Student Applications by ID
export const getStudentApplications = async (req, res) => {
    try {
        const requestedId = req.params.id;

        if (req.user.role === "student" && req.user.id !== requestedId) {
            return res.status(403).json({
                success: false,
                message: "Forbidden: access denied"
            });
        }

        const applications = await Application.find({
            studentId: requestedId
        })
            .populate("studentId")
            .populate("driveId");

        res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get applications for the currently authenticated student
export const getMyApplications = async (req, res) => {
    try {
        if (req.user?.role !== "student") {
            return res.status(403).json({
                success: false,
                message: "Only students can view their applications"
            });
        }

        const applications = await Application.find({
            studentId: req.user.id
        })
            .populate("driveId")
            .populate("studentId");

        res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get all applications (admin only)
export const getAllApplications = async (req, res) => {
    try {
        if (req.user?.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Only admins can view all applications"
            });
        }

        const applications = await Application.find()
            .populate("studentId")
            .populate("driveId");

        res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update application status (admin only)
export const updateApplicationStatus = async (req, res) => {
    try {
        if (req.user?.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Only admins can update application status"
            });
        }

        const { status } = req.body;
        if (!status) {
            return res.status(400).json({
                success: false,
                message: "A status value is required"
            });
        }

        const application = await Application.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        )
            .populate("studentId")
            .populate("driveId");

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Application status updated",
            application
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};