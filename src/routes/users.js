const express = require('express')
const { listUsers, createUser, updateUser, deleteUser } = require('../data/usersMysql')

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const data = await listUsers()
    res.json(data)
  } catch (e) {
    res.status(500).json({ error: 'server_error' })
  }
})

router.post('/', async (req, res) => {
  try {
    const data = await createUser(req.body)
    res.status(201).json(data)
  } catch (e) {
    res.status(500).json({ error: 'server_error' })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const data = await updateUser(req.params.id, req.body)
    res.json(data)
  } catch (e) {
    res.status(500).json({ error: 'server_error' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const data = await deleteUser(req.params.id)
    res.json(data)
  } catch (e) {
    res.status(500).json({ error: 'server_error' })
  }
})

module.exports = router