const express = require("express");
const router = express.Router();

const {
  createAccount,
  getAccounts,
} = require("../controllers/accountController");
const authenticateToken = require("../middleware/authMiddleware");

router.use(authenticateToken);
router.post("/", createAccount);
router.get("/", getAccounts);

module.exports = router;
