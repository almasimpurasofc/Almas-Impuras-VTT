import { initial, type Scene, ground, clamp, type Token } from './model'
let database: Promise<IDBDatabase> | undefined
function db() {
  return (database ??= new Promise((ok, no) => {
    const request = indexedDB.open('almas-impuras-vtt', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('cenas')
    request.onsuccess = () => ok(request.result)
    request.onerror = () => no(request.error)
  }))
}
export async function save(s: Scene) {
  const t = (await db()).transaction('cenas', 'readwrite')
  t.objectStore('cenas').put(s, 'local')
  return new Promise<void>((ok, no) => {
    t.oncomplete = () => ok()
    t.onabort = () => no(t.error)
  })
}
export async function load(): Promise<Scene> {
  const req = (await db()).transaction('cenas').objectStore('cenas').get('local')
  return new Promise((ok, no) => {
    req.onsuccess = () => ok(req.result || initial())
    req.onerror = () => no(req.error)
  })
}
export const imageOK = (url: unknown): url is string =>
  typeof url === 'string' && /^data:image\/(png|webp|jpeg|gif);base64,[a-z0-9+/=]+$/i.test(url)
export function valid(s: Scene) {
  const num = Number.isFinite
  const cell = (a: number) => Number.isInteger(a) && a > 0 && a <= 200
  return (
    s &&
    typeof s.name === 'string' &&
    s.name.length <= 100 &&
    cell(s.w) &&
    cell(s.h) &&
    (s.bg === ground || imageOK(s.bg)) &&
    Array.isArray(s.tokens) &&
    s.tokens.length <= 100 &&
    s.tokens.every(
      (t) =>
        t &&
        typeof t.name === 'string' &&
        t.name.length <= 100 &&
        typeof t.id === 'string' &&
        t.id.length <= 60 &&
        (!t.img || imageOK(t.img)) &&
        [t.x, t.y, t.hp, t.max, t.mp, t.mmax, t.ini, t.face, t.side, t.size].every(num) &&
        t.max > 0 &&
        t.size >= 1 &&
        t.size <= 4 &&
        colorsOK(t),
    ) &&
    new Set(s.tokens.map((t) => t.id)).size === s.tokens.length &&
    typeof s.turn === 'string' &&
    num(s.round) &&
    Array.isArray(s.lines) &&
    s.lines.length <= 150 &&
    s.lines.every((l) => Array.isArray(l) && l.length <= 1500 && l.every((p) => num(p?.x) && num(p?.y)))
  )
}
function colorsOK(t: Token) {
  return (
    Number.isInteger(t.side) &&
    t.side >= 0 &&
    t.side < 5 &&
    Number.isInteger(t.face) &&
    t.face >= 0 &&
    t.face < 6
  )
}
export async function picture(file: File, limit: number) {
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type) || file.size > 24e6)
    throw Error('Use PNG, JPEG, WebP ou GIF de até 24 MB.')
  const img = await createImageBitmap(file)
  const ratio = Math.min(1, limit / Math.max(img.width, img.height))
  const c = document.createElement('canvas')
  c.width = Math.max(1, img.width * ratio)
  c.height = Math.max(1, img.height * ratio)
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
  img.close()
  return c.toDataURL('image/webp', 0.9)
}
// Importa somente a parte pública necessária à mesa. Não guardar notas ou contas.
export function fromApp(data: any): Partial<Token>[] {
  const list = data?.t === 'ficha-almas-impuras' ? [data.ficha] : Object.values(data?.fichas || {})
  const n = (x: unknown, fallback: number) =>
    x !== '' && Number.isFinite(Number(x)) ? clamp(Math.trunc(Number(x)), 0, 99999) : fallback
  return list
    .filter((x: any) => x?.f)
    .slice(0, 100)
    .map((x: any) => {
      const f = x.f,
        max = Math.max(1, n(f.pvm, n(f.pv, 1))),
        mmax = n(f.pmm, n(f.pm, 0))
      return {
        name: String(f.nome || 'Sem nome').slice(0, 36),
        max,
        mmax,
        hp: Math.min(max, n(f.pv, max)),
        mp: Math.min(mmax, n(f.pm, mmax)),
        ini: -99,
        side: x.npc ? 1 : 0,
        face: x.npc ? 4 : 0,
        img: imageOK(x.foto) ? x.foto : undefined,
      }
    })
}
