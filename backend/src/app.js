const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/UserRoutes");
const authRoutes = require("./routes/authRoutes");
const accountRoutes = require("./routes/accountRoutes");

const authenticateToken = require("./middleware/authMiddleware");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "FinTrack API is running!",
  });
});

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/accounts", accountRoutes);

app.get("/api/protected", authenticateToken, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Protected API accessed",
    user: req.user,
  });
});

module.exports = app;
