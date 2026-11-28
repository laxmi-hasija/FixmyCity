const Issue = require("../models/Issue");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const cloudinary = require("../config/cloudinary");

const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "fixmycity" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(fileBuffer);
  });
};

const createIssue = async (req, res) => {
  try {
    const { title, description, location, category } = req.body;

    if (!title || !description || !location || !category) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image of the issue",
      });
    }

    // Check if the reporting user has been blocked by admin
    const reporter = await User.findById(req.user.id);
    if (reporter && (reporter.status || "").toLowerCase() === "blocked") {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked by the admin. You cannot report complaints.",
      });
    }

    const uploadResult = await uploadToCloudinary(req.file.buffer);

    const newIssue = await Issue.create({
      title,
      description,
      location,
      category,
      image: uploadResult.secure_url,
      reportedBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Issue created successfully",
      issue: newIssue,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to report issue",
      error: error.message,
    });
  }
};

const getMyIssues = async (req, res) => {
  try {
    const issues = await Issue.find({
      reportedBy: req.user.id,
    }).sort({ createdAt: -1 }).populate("reportedBy", "name");

    return res.status(200).json({
      success: true,
      issues,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch issues",
      error: error.message,
    });
  }
};

const getPublicStats = async (req, res) => {
  try {
    const totalIssues = await Issue.countDocuments();
    const resolvedIssues = await Issue.countDocuments({ status: "Resolved" });
    const activeIssues = await Issue.countDocuments({
      status: { $in: ["Pending", "In Progress", "Under Review"] },
    });
    const resolutionRate =
      totalIssues > 0 ? Math.round((resolvedIssues / totalIssues) * 100) : 0;

    return res.status(200).json({
      success: true,
      stats: {
        totalIssues,
        resolvedIssues,
        activeIssues,
        resolutionRate,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch stats",
      error: error.message,
    });
  }
};

const getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find()
      .populate("reportedBy", "name email")
      .sort({
        createdAt: -1,
      });

    return res.status(200).json({
      success: true,
      issues,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch issues",
      error: error.message,
    });
  }
};

const getIssueById = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found",
      });
    }

    return res.status(200).json({
      success: true,
      issue,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch issue details",
      error: error.message,
    });
  }
};

const updateIssueStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = [
      "Pending",
      "In Progress",
      "Under Review",
      "Resolved",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    const issue = await Issue.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Issue status updated successfully",
      issue,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to update issue status",
      error: error.message,
    });
  }
};

const deleteIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found",
      });
    }

    // Check authorization if token is provided
    const authHeader = req.headers.authorization;
    if (authHeader) {
      try {
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        // If not an admin, verify ownership and Pending status
        if (decoded.role !== "admin") {
          if (issue.reportedBy.toString() !== decoded.id) {
            return res.status(403).json({
              success: false,
              message: "You are not authorized to delete this issue",
            });
          }

          if (issue.status !== "Pending") {
            return res.status(400).json({
              success: false,
              message: "You can only delete an issue while it is in Pending status",
            });
          }
        }
      } catch (tokenErr) {
        // Continue if token verification fails
      }
    }

    await Issue.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Issue deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to delete issue",
      error: error.message,
    });
  }
};

module.exports = {
  createIssue,
  getMyIssues,
  getAllIssues,
  getIssueById,
  getPublicStats,
  updateIssueStatus,
  deleteIssue,
};