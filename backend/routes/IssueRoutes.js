const {createIssue,  getMyIssues,} = require("../controllers/issueControllers");
const authMiddleware = require("../middlewares/authMiddleware");

const express = require("express");
const router = express.Router();
router.post('/', authMiddleware,createIssue);

router.get("/my-issues", authMiddleware, getMyIssues);
module.exports=router;