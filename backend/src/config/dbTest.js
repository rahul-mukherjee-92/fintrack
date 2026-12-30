const pool = require("./db");

async function testConnection() {
  try {
    const [rows] = await pool.query(
      "SELECT VERSION() AS mySqlVersion, DATABASE() AS dbName",
    );

    console.log("DB Connection successful!");
    console.log(rows[0]);
  } catch (error) {
    console.error("DB connection failed: ", error.message);
  } finally {
    await pool.end();
  }
}

testConnection();
