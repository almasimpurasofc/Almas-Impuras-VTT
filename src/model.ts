export type Point = { x: number; y: number }
export type Token = Point & {
  id: string
  name: string
  hp: number
  max: number
  mp: number
  mmax: number
  ini: number
  face: number
  img?: string
  size: number
  side: number
}
export type Scene = {
  name: string
  bg: string
  w: number
  h: number
  tokens: Token[]
  turn: string
  round: number
  lines: Point[][]
}
export const art = '/arte/herois.webp'
export const ground = '/arte/santuario.webp'
export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
export function distance(a: Point, b: Point) {
  const x = Math.abs(Math.floor(a.x) - Math.floor(b.x)),
    y = Math.abs(Math.floor(a.y) - Math.floor(b.y))
  return 1.5 * (Math.max(x, y) + Math.floor(Math.min(x, y) / 2))
}
export const ordered = (s: Scene) => s.tokens.filter((t) => t.ini !== -99).sort((a, b) => b.ini - a.ini)
export function advance(s: Scene, d: number) {
  const list = ordered(s)
  if (!list.length) return
  let i = list.findIndex((t) => t.id === s.turn) + d
  if (i < 0) {
    if (s.round === 1) return
    i = list.length - 1
    s.round--
  }
  if (i >= list.length) {
    i = 0
    s.round++
  }
  s.turn = list[i].id
}
export function snap(s: Scene, p: Point, size = 1) {
  const half = size / 2
  return {
    x: clamp(Math.round(p.x - half) + half, half, s.w - half),
    y: clamp(Math.round(p.y - half) + half, half, s.h - half),
  }
}
export const colors = ['#71b7dc', '#e75743', '#f2c767', '#a68bed', '#72c7a1']
export function initial(): Scene {
  function token(
    name: string,
    face: number,
    x: number,
    y: number,
    ini: number,
    hp: number,
    max: number,
    side: number,
  ): Token {
    return {
      name,
      face,
      x: x + 0.5,
      y: y + 0.5,
      ini,
      hp,
      max,
      mp: 10,
      mmax: 10,
      side,
      size: 1,
      id: 't' + face,
    }
  }
  return {
    name: 'Santuário Perdido',
    w: 21,
    h: 14,
    bg: ground,
    lines: [],
    round: 1,
    turn: 't0',
    tokens: [
      token('Kael', 0, 8, 8, 19, 24, 28, 2),
      token('Lyra', 1, 10, 9, 16, 16, 22, 3),
      token('Lobo Sombrio', 3, 8, 5, 14, 12, 18, 1),
      token('Tharen', 2, 12, 8, 12, 21, 23, 4),
      token('Demônio', 4, 11, 4, 8, 32, 40, 1),
    ],
  }
}
export class Camera {
  x = 0
  y = 0
  zoom = 1
  tilt = 0
  width = 0
  height = 0
  base = 1
  get k() {
    return this.base * this.zoom * (1 + this.tilt * this.boost)
  }
  private boost = 0
  get sy() {
    return this.k * (1 - this.tilt * 0.38)
  }
  resize(w: number, h: number, s: Scene) {
    this.width = w
    this.height = h
    this.base = Math.min(Math.max(w / s.w, h / s.h), w / Math.min(s.w, 7.5))
    this.boost = clamp(h / s.h / 0.62 / this.base - 1, 0, w < 700 ? 0 : 0.36)
  }
  center(s: Scene, fit = false) {
    this.resize(this.width, this.height, s)
    this.x = s.w / 2
    this.y = s.h / 2
    this.zoom = fit
      ? Math.min(this.width / s.w, this.height / s.h / (1 - 0.38 * this.tilt)) /
        (this.base * (1 + this.tilt * this.boost))
      : 1
  }
  screen(p: Point) {
    return { x: (p.x - this.x) * this.k + this.width / 2, y: (p.y - this.y) * this.sy + this.height / 2 }
  }
  world(p: Point) {
    return { x: (p.x - this.width / 2) / this.k + this.x, y: (p.y - this.height / 2) / this.sy + this.y }
  }
  anchor(p: Point, at: Point, s: Scene) {
    this.x = clamp(at.x - (p.x - this.width / 2) / this.k, 0, s.w)
    this.y = clamp(at.y - (p.y - this.height / 2) / this.sy, 0, s.h)
  }
}
