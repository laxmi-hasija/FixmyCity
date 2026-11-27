const {
  createIssue,
  getMyIssues,
  getAllIssues,
  getIssueById,
  getPublicStats,
  updateIssueStatus,
  deleteIssue,
} = require("../controllers/issueControllers");
const authMiddleware = require("../middlewares/authMiddleware");

const upload = require("../uploads/uploadMiddleware");
const express = require("express");
const router = express.Router();
router.post('/', authMiddleware,upload.single("image"),createIssue);
router.get('/manageissues', getAllIssues );
router.get("/stats", getPublicStats);
router.get("/my-issues", authMiddleware, getMyIssues);
router.get("/:id", getIssueById);
router.get("/" , getAllIssues);
router.patch("/:id/status", updateIssueStatus);
router.delete("/:id", deleteIssue);
module.exports=router;