const fs = require('fs')
const path = require('path')
const dotenv = require('dotenv')
dotenv.config()

const pool = require('../src/config/mysql')
const { getDb, disconnect } = require('../src/config/mongo')

async function seedMySQL() {
  const initSqlPath = path.resolve(__dirname, 'init-mysql.sql')
  const initSql = fs.readFileSync(initSqlPath, 'utf8')
  await pool.query(initSql)
  const users = [
    { name: 'Alice', email: 'alice@example.com' },
    { name: 'Bob', email: 'bob@example.com' },
    { name: 'Charlie', email: 'charlie@example.com' }
  ]
  for (const u of users) {
    await pool.query(
      'INSERT INTO users (name, email) VALUES (?, ?) ON DUPLICATE KEY UPDATE name=VALUES(name)',
      [u.name, u.email]
    )
  }
}

async function seedMongo() {
  const db = await getDb()
  await db.collection('notes').createIndex({ createdAt: 1 })
  const notes = [
    { title: 'Welcome', content: 'Mongo note 1', createdAt: new Date() },
    { title: 'Getting Started', content: 'Mongo note 2', createdAt: new Date() },
    { title: 'Tips', content: 'Mongo note 3', createdAt: new Date() }
  ]
  await db.collection('notes').insertMany(notes, { ordered: false })
}

const only = process.argv[2]

async function main() {
  console.log('seed:start')
  if (!only || only === 'mysql') {
    try {
      await seedMySQL()
      console.log('seed:mysql:ok')
    } catch (e) {
      console.log('seed:mysql:error', e && e.message)
    }
  }
  if (!only || only === 'mongo') {
    try {
      await seedMongo()
      console.log('seed:mongo:ok')
    } catch (e) {
      console.log('seed:mongo:error', e && e.message)
    }
  }
  try {
    await disconnect()
  } catch {}
  try {
    await pool.end()
  } catch {}
  console.log('seed:done')
}

main()