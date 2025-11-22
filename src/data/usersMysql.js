const pool = require('../config/mysql')

async function listUsers() {
  const [rows] = await pool.query('SELECT id, name, email FROM users LIMIT 50')
  return rows
}

async function createUser(payload) {
  const { name, email } = payload
  const [result] = await pool.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email])
  return { id: result.insertId, name, email }
}

async function updateUser(id, payload) {
  const { name, email } = payload
  await pool.query('UPDATE users SET name=?, email=? WHERE id=?', [name, email, id])
  const [rows] = await pool.query('SELECT id, name, email FROM users WHERE id=?', [id])
  return rows[0]
}

async function deleteUser(id) {
  await pool.query('DELETE FROM users WHERE id=?', [id])
  return { id: Number(id) }
}

module.exports = { listUsers, createUser, updateUser, deleteUser }