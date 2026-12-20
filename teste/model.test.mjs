import { test } from 'node:test'
import assert from 'node:assert/strict'
import { distance, Camera, advance, initial, snap } from '../src/model.ts'
test('diagonais de Almas Impuras e ortogonais', () => {
  assert.deepEqual(
    [0, 1, 2, 3, 4].map((i) => distance({ x: 0, y: 0 }, { x: i, y: i })),
    [0, 1.5, 4.5, 6, 9],
  )
  assert.equal(distance({ x: 4, y: 1 }, { x: 0, y: 3 }), 7.5)
})
test('coordenadas da cena nos dois modos', () => {
  const c = new Camera(),
    s = initial()
  for (const [w, h] of [
    [1440, 900],
    [360, 740],
    [844, 339],
  ]) {
    c.resize(w, h, s)
    c.center(s)
    for (c.tilt of [0, 0.2, 0.5, 1])
      for (const t of s.tokens) {
        const pos = c.world(c.screen(t))
        assert.ok(Math.abs(pos.x - t.x) < 1e-8 && Math.abs(pos.y - t.y) < 1e-8)
      }
  }
  assert.deepEqual(snap(s, { x: 25, y: -3 }, 2), { x: 20, y: 1 })
})
test('iniciativa, sem voltar a uma rodada zero', () => {
  const s = initial()
  advance(s, -1)
  assert.equal(s.turn, 't0')
  for (let i = 0; i < 5; i++) advance(s, 1)
  assert.equal(s.round, 2)
  assert.equal(s.turn, 't0')
  advance(s, -1)
  assert.equal(s.round, 1)
  assert.equal(s.turn, 't4')
})
