const dotenv = require('dotenv')
dotenv.config()

const pool = require('../src/config/mysql')
const { getDb, disconnect } = require('../src/config/mongo')

const only = process.argv[2]

async function cleanMySQL() {
  await pool.query('DELETE FROM users')
}

async function cleanMongo() {
  const db = await getDb()
  await db.collection('notes').deleteMany({})
}

async function main() {
  if (!only || only === 'mysql') {
    try {
      await cleanMySQL()
      console.log('clean:mysql:ok')
    } catch (e) {
      console.log('clean:mysql:error', e && e.message)
    }
  }
  if (!only || only === 'mongo') {
    try {
      await cleanMongo()
      console.log('clean:mongo:ok')
    } catch (e) {
      console.log('clean:mongo:error', e && e.message)
    }
  }
  try {
    await disconnect()
  } catch {}
  try {
    await pool.end()
  } catch {}
}

main()