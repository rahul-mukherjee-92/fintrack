const pool = require("../config/db");

// Create new a/c
const createAccount = async (req, res) => {
  try {
    const { accountName, accountType, openingBalance } = req.body;

    // Validate i/p
    if (!accountName || !accountType) {
      return res.status(400).json({
        success: false,
        message: "Account name and type are required",
      });
    }

    const allowedTypes = ["SAVINGS", "CURRENT", "CASH", "CREDIT_CARD"];
    if (!allowedTypes.includes(accountType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid account type",
      });
    }

    const balance = openingBalance ?? 0;

    if (!Number.isFinite(balance) || balance < 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid opening balance",
      });
    }

    // Get auth user ID from JWT middleware
    const userId = req.user.userId;
    const [result] = await pool.execute(
      `INSERT INTO accounts
            (user_id, account_name, account_type, opening_balance)
            VALUES (?, ?, ?, ?)`,
      [userId, accountName.trim(), accountType, balance],
    );

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: {
        id: result.insertId,
        accountName: accountName.trim(),
        accountType,
        openingBalance: balance,
      },
    });
  } catch (error) {
    console.error("Create account error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create account",
    });
  }
};

// Get accounts belonging to logged-in user
const getAccounts = async (req, res) => {
  try {
    const userId = req.user.userId;
    const [accounts] = await pool.execute(
      `
        SELECT id, account_name, account_type, opening_balance, currency_code, created_at
        FROM accounts
        WHERE user_id = ?
        ORDER BY created_at DESC`,
      [userId],
    );

    return res.status(200).json({
      success: true,
      data: accounts,
    });
  } catch (error) {
    console.error("Get accounts error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to get accounts",
    });
  }
};

module.exports = {
  createAccount,
  getAccounts,
};
