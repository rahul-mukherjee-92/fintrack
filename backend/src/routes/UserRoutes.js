const express = require("express");
const router = express.Router();

const { fetchUsers, createUser } = require("../controllers/UserController");

router.get("/", fetchUsers);
router.post("/", createUser);

module.exports = router;
