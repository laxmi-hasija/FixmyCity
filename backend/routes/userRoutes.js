const express = require("express");
const {
  getAllUsers,
  toggleUserStatus,
  deleteUser,
  getMyProfile,
} = require("../controllers/userControllers");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/me", authMiddleware, getMyProfile);
router.get("/", getAllUsers);
router.patch("/:id/status", toggleUserStatus);
router.delete("/:id", deleteUser);

module.exports = router;
