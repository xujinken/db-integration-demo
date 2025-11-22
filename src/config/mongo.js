const { MongoClient } = require('mongodb')
const config = require('./env')

let client

async function getDb() {
  if (!client) {
    client = new MongoClient(config.mongo.uri, { maxPoolSize: 10 })
    await client.connect()
  }
  return client.db(config.mongo.dbName)
}

async function disconnect() {
  if (client) {
    await client.close()
    client = undefined
  }
}

module.exports = { getDb, disconnect }