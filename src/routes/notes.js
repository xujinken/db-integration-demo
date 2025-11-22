const express = require('express')
const { listNotes, createNote, updateNote, deleteNote } = require('../data/notesMongo')

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const data = await listNotes()
    res.json(data)
  } catch (e) {
    res.status(500).json({ error: 'server_error' })
  }
})

router.post('/', async (req, res) => {
  try {
    const data = await createNote(req.body)
    res.status(201).json(data)
  } catch (e) {
    res.status(500).json({ error: 'server_error' })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const data = await updateNote(req.params.id, req.body)
    res.json(data)
  } catch (e) {
    res.status(500).json({ error: 'server_error' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const data = await deleteNote(req.params.id)
    res.json(data)
  } catch (e) {
    res.status(500).json({ error: 'server_error' })
  }
})

module.exports = router