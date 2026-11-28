require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const issueRoutes = require("./routes/IssueRoutes");
const userRoutes = require("./routes/userRoutes");
const app = express();
const path = require("path");
app.use(cors());
app.use(express.json());
connectDB();
app.use("/api/issues", issueRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("FixMyCity Backend is Running 🚀");
});
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

const PORT = process.env.PORT || 5000;
app.use("/api/auth", authRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
