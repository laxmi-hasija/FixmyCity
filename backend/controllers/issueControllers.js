const Issue = require("../models/Issue");

const createIssue = async (req, res) => {
  try {
    const { title, description, location, category } = req.body;

    if (!title || !description || !location || !category) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const newIssue = await Issue.create({
      title,
      description,
      location,
      category,

      image: req.file
        ? `/uploads/${req.file.filename}`
        : "",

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
    }).sort({ createdAt: -1 });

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

const getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find().sort({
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

module.exports = {
  createIssue,
  getMyIssues,
  getAllIssues,
  getIssueById,
};