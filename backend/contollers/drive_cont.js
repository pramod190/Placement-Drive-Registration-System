import PlacementDrive from "../models/placement_drive.js";

// Create Drive
export const createdrive = async (req, res) => {
    try {

        const drive = await PlacementDrive.create(req.body);

        res.status(201).json({
            success: true,
            message: "Drive Created Successfully",
            drive
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Drive
export const updatedrive = async (req, res) => {
    try {

        const drive = await PlacementDrive.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!drive) {
            return res.status(404).json({
                success: false,
                message: "Drive Not Found"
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

// Get all drives
export const getDrives = async (req, res) => {
    try {
        const drives = await PlacementDrive.find();
        res.status(200).json({
            success: true,
            count: drives.length,
            drives
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Drive
export const deletedrive = async (req, res) => {
    try {

        const drive = await PlacementDrive.findByIdAndDelete(
            req.params.id
        );

        if (!drive) {
            return res.status(404).json({
                success: false,
                message: "Drive Not Found"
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