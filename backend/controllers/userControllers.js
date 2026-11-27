const User = require("../models/User");
const Issue = require("../models/Issue");

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });

    const usersWithCounts = await Promise.all(
      users.map(async (u) => {
        const issuesCount = await Issue.countDocuments({ reportedBy: u._id });
        return {
          _id: u._id,
          name: u.name,
          email: u.email,
          role: u.role || "citizen",
          status: u.status || "Active",
          createdAt: u.createdAt,
          issuesCount,
        };
      })
    );

    return res.status(200).json({
      success: true,
      users: usersWithCounts,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch users",
      error: error.message,
    });
  }
};

const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const currentStatus = (user.status || "Active").toLowerCase();
    const newStatus = currentStatus === "blocked" ? "Active" : "Blocked";

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { status: newStatus },
      { new: true }
    ).select("-password");

    return res.status(200).json({
      success: true,
      message: `User ${newStatus === "Active" ? "unblocked" : "blocked"} successfully`,
      user: updatedUser,
    });
  } catch (error) {
    console.error("Error in toggleUserStatus:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to update user status",
      error: error.message,
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to delete user",
      error: error.message,
    });
  }
};

const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch user profile",
      error: error.message,
    });
  }
};

module.exports = {
  getAllUsers,
  toggleUserStatus,
  deleteUser,
  getMyProfile,
};
