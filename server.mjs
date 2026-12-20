import http from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomUUID } from 'node:crypto'
import { WebSocketServer, WebSocket } from 'ws'

const dist = fileURLToPath(new URL('./dist/', import.meta.url))
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
}
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost')
    const file = path.resolve(dist, '.' + (url.pathname === '/' ? '/index.html' : url.pathname))
    if (!file.startsWith(dist) || !Object.hasOwn(types, path.extname(file))) throw Error()
    const buffer = await readFile(file)
    res
      .writeHead(200, {
        'Content-Type': types[path.extname(file)],
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'no-referrer',
      })
      .end(buffer)
  } catch {
    res.writeHead(404).end()
  }
})

// O servidor vincula um convite a uma única peça. O mestre valida a cena
// e envia o estado atual a cada nova conexão. Nenhuma ficha fica no servidor.
const rooms = new Set(),
  invites = new Map()
const wss = new WebSocketServer({ server, path: '/mesa', maxPayload: 8 * 1024 * 1024 })
function send(ws, m) {
  if (ws.readyState !== WebSocket.OPEN) return
  if (ws.bufferedAmount > 12 * 1024 * 1024) return ws.terminate()
  ws.send(JSON.stringify(m))
}
const broadcast = (room, m) => {
  for (const c of room.clients) send(c, m)
}
const validPoint = (p) => p && Number.isFinite(p.x) && Number.isFinite(p.y)
wss.on('connection', (ws) => {
  ws.on('error', () => ws.terminate())
  ws.alive = true
  ws.on('pong', () => (ws.alive = true))
  let room = null,
    token = '',
    n = 0,
    start = 0
  const idle = setTimeout(() => {
    if (!room) ws.close(1008)
  }, 10000)
  ws.on('message', (buf) => {
    if (Date.now() - start > 1000) {
      start = Date.now()
      n = 0
    }
    if (++n > 60 || ((!room || ws !== room.owner) && buf.length > 1024)) return ws.close(1008)
    let m
    try {
      m = JSON.parse(buf)
    } catch {
      return ws.close(1008)
    }
    if (!m || typeof m.type !== 'string') return
    if (!room) {
      if (m.type === 'create' && rooms.size < 100) {
        room = { owner: ws, clients: new Set(), keys: new Map() }
        rooms.add(room)
        return send(ws, { type: 'ready' })
      }
      const grant = invites.get(m.key)
      if (m.type !== 'join' || !grant || grant.room.clients.size >= 24)
        return ws.close(4001, 'Convite indisponível')
      room = grant.room
      token = grant.token
      room.clients.add(ws)
      send(ws, { type: 'joined', token })
      send(room.owner, { type: 'sync', count: room.clients.size })
      return
    }
    if (ws === room.owner) {
      if (m.type === 'invite' && typeof m.token === 'string' && m.token.length <= 60) {
        if (!room.keys.has(m.token)) {
          if (room.keys.size >= 120) return
          const key = randomUUID()
          room.keys.set(m.token, key)
          invites.set(key, { room, token: m.token })
        }
        send(ws, { type: 'link', key: room.keys.get(m.token) })
      }
      if (['scene', 'moved', 'pin', 'dice'].includes(m.type)) broadcast(room, m)
    } else if (m.type === 'move' && token && validPoint(m.at)) {
      send(room.owner, { type: 'move', token, at: { x: m.at.x, y: m.at.y } })
    } else if (
      (m.type === 'pin' && validPoint(m.at)) ||
      (m.type === 'roll' && [4, 6, 8, 10, 12, 20].includes(m.sides))
    ) {
      send(
        room.owner,
        m.type === 'pin'
          ? { type: 'pin', at: { x: m.at.x, y: m.at.y } }
          : { type: 'roll', sides: m.sides, token },
      )
    }
  })
  ws.on('close', () => {
    clearTimeout(idle)
    if (!room) return
    if (ws === room.owner) {
      for (const key of room.keys.values()) invites.delete(key)
      for (const other of room.clients) other.close(4002, 'Mesa encerrada')
      rooms.delete(room)
    } else {
      room.clients.delete(ws)
      send(room.owner, { type: 'count', count: room.clients.size })
    }
  })
})
setInterval(() => {
  for (const c of wss.clients) {
    if (!c.alive) c.terminate()
    else {
      c.alive = false
      c.ping()
    }
  }
}, 30000).unref()
server.listen(Number(process.env.PORT || 3000), '0.0.0.0', () =>
  console.log('Mesa Virtual', server.address().port),
)
