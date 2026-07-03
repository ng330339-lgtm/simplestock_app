const db = require('../config/db');

const findByEmail = async (email) => {
  const [rows] = await db.execute('SELECT id, email, password FROM users WHERE email = ?', [email]);
  return rows[0];
};

const createUser = async (email, passwordHash) => {
  const [result] = await db.execute('INSERT INTO users (email, password) VALUES (?, ?)', [email, passwordHash]);
  return { id: result.insertId, email };
};

module.exports = {
  findByEmail,
  createUser,
};
