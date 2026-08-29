const {createIssue,  getMyIssues,getAllIssues, getIssueById} = require("../controllers/issueControllers");
const authMiddleware = require("../middlewares/authMiddleware");

const upload = require("../uploads/uploadMiddleware");
const express = require("express");
const router = express.Router();
router.post('/', authMiddleware,upload.single("image"),createIssue);

router.get("/my-issues", authMiddleware, getMyIssues);
router.get("/:id", getIssueById);
router.get("/" , getAllIssues);
module.exports=router;