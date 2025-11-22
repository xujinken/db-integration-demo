const dotenv = require('dotenv')
dotenv.config()

const config = {
  port: process.env.PORT || '3000',
  mysql: {
    host: process.env.MYSQL_HOST || 'localhost',
    port: parseInt(process.env.MYSQL_PORT || '3306', 10),
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'test',
    connectionLimit: parseInt(process.env.MYSQL_POOL_SIZE || '10', 10)
  },
  mongo: {
    uri: process.env.MONGO_URI || 'mongodb://localhost:27017',
    dbName: process.env.MONGO_DB || 'test'
  }
}

module.exports = config