const express = require('express')
const users = require('./routes/users')
const notes = require('./routes/notes')

const app = express()

app.use(express.json())
app.get('/health', (req, res) => res.json({ ok: true }))
app.use('/users', users)
app.use('/notes', notes)

module.exports = app