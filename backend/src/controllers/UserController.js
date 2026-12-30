const pool = require("../config/db");
const bcrypt = require("bcrypt");

const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, Email & Password are mandatory fields!",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password msut be at least 8 characters long!",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const [result] = await pool.execute(
      `INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)`,
      [name.trim(), email.trim().toLowerCase(), passwordHash],
    );
    console.log("result", result);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        id: result.insertId,
        name: name.trim(),
        email: email.trim().toLowerCase(),
      },
    });
  } catch (error) {
    console.error("Error creating user:", error.message);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to register user",
    });
  }
};

const fetchUsers = async (req, res) => {
  try {
    const [users] = await pool.query(
      "SELECT id, name, email, created_at FROM users",
    );

    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    console.error("Error fetching users: ", error.message);
    res.status(500).json({
      success: false,
      message: "Error fetching users",
    });
  }
};

module.exports = { fetchUsers, createUser };
