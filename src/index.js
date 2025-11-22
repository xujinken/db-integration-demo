const app = require('./app')
const config = require('./config/env')

app.listen(Number(config.port), () => {
  console.log(`server:${config.port}`)
})