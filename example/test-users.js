const dotenv = require('dotenv')
dotenv.config()

const BASE = `http://localhost:${process.env.PORT || 3000}`

function request(method, path, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : undefined
    const url = new URL(path, BASE)
    const mod = url.protocol === 'https:' ? require('https') : require('http')
    const headers = { 'Content-Type': 'application/json' }
    if (data) headers['Content-Length'] = Buffer.byteLength(data)
    const req = mod.request({ hostname: url.hostname, port: url.port, path: url.pathname + url.search, method, headers }, res => {
      let raw = ''
      res.on('data', c => (raw += c))
      res.on('end', () => {
        try {
          const parsed = raw ? JSON.parse(raw) : undefined
          resolve({ status: res.statusCode, data: parsed })
        } catch (e) {
          resolve({ status: res.statusCode, data: raw })
        }
      })
    })
    req.on('error', reject)
    if (data) req.write(data)
    req.end()
  })
}

async function testUsers() {
  const name = `User_${Date.now()}`
  const email = `user_${Date.now()}@example.com`
  const created = await request('POST', '/users', { name, email })
  console.log('users:create', created.status, created.data)
  const id = created.data && created.data.id
  const listed = await request('GET', '/users')
  console.log('users:list', listed.status, Array.isArray(listed.data) ? listed.data.length : listed.data)
  if (id) {
    const updated = await request('PUT', `/users/${id}`, { name: `${name}_2`, email })
    console.log('users:update', updated.status, updated.data)
    const deleted = await request('DELETE', `/users/${id}`)
    console.log('users:delete', deleted.status, deleted.data)
  }
}

async function main() {
  const health = await request('GET', '/health')
  console.log('health', health.status, health.data)
  await testUsers()
}

main()