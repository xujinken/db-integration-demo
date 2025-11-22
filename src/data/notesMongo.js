const { getDb } = require('../config/mongo')
const { ObjectId } = require('mongodb')

async function listNotes() {
  const db = await getDb()
  return db.collection('notes').find({}).limit(50).toArray()
}

async function createNote(payload) {
  const db = await getDb()
  const { title, content } = payload
  const res = await db.collection('notes').insertOne({ title, content, createdAt: new Date() })
  return { id: res.insertedId.toString(), title, content }
}

async function updateNote(id, payload) {
  const db = await getDb()
  const { title, content } = payload
  await db.collection('notes').updateOne({ _id: new ObjectId(id) }, { $set: { title, content } })
  const doc = await db.collection('notes').findOne({ _id: new ObjectId(id) })
  return { id: doc._id.toString(), title: doc.title, content: doc.content }
}

async function deleteNote(id) {
  const db = await getDb()
  await db.collection('notes').deleteOne({ _id: new ObjectId(id) })
  return { id }
}

module.exports = { listNotes, createNote, updateNote, deleteNote }