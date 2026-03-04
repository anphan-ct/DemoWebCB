const db = require("../config/db");

exports.findByUsername = async (username) => {
  const [rows] = await db.execute(
    "SELECT * FROM users WHERE username = ?",
    [username]
  );
  return rows[0];
};

exports.createUser = async (username, password) => {
  const [result] = await db.execute(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [username, password]
  );
  return result.insertId;
};