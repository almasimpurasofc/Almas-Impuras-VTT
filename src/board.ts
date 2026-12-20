import {
  Camera,
  ground,
  art,
  clamp,
  colors,
  distance,
  snap,
  type Token,
  type Scene,
  type Point,
} from './model'
type Drag = {
  kind: string
  from: Point
  to: Point
  id?: string
  line?: Point[]
  moved: boolean
  start: Point
}
export class Board {
  cam = new Camera()
  tool = 'move'
  grid = true
  names = true
  alpha = 0.24
  private drag?: Drag
  private pins: { at: Point; time: number }[] = []
  private images = new Map<string, HTMLImageElement>()
  private ctx: CanvasRenderingContext2D
  private queued = false
  private pointers = new Map<number, Point>()
  private pinch?: { dist: number; z: number; at: Point }
  private target = 0
  private last = 0
  onZoom = () => {}
  onMove = (id: string, p: Point) => {}
  onToken = (t: Token) => {}
  onPin = (p: Point) => {}
  onLine = (l: Point[]) => {}
  allowed = (id: string) => true
  constructor(
    private canvas: HTMLCanvasElement,
    public scene: Scene,
  ) {
    this.ctx = canvas.getContext('2d', { alpha: false })!
    this.resize()
    this.cam.center(scene)
    new ResizeObserver(() => this.resize()).observe(canvas)
    this.bind()
    document.fonts.ready.then(this.invalidate)
  }
  change(s: Scene, reset = false) {
    const prev = this.scene
    this.scene = s
    if (reset || prev.bg !== s.bg || prev.w !== s.w || prev.h !== s.h) {
      this.cam.center(s)
      this.onZoom()
      this.drag = undefined
    }
    for (const k of this.images.keys())
      if (k !== s.bg && k !== art && !s.tokens.some((t) => t.img === k)) this.images.delete(k)
    this.invalidate()
  }
  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas,
      dpr = Math.min(devicePixelRatio, 2)
    this.canvas.width = Math.round(w * dpr)
    this.canvas.height = Math.round(h * dpr)
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    this.cam.resize(w, h, this.scene)
    this.invalidate()
  }
  invalidate = () => {
    if (!this.queued) {
      this.queued = true
      requestAnimationFrame(this.render)
    }
  }
  private image(key: string) {
    let img = this.images.get(key)
    if (!img) {
      img = new Image()
      img.onload = this.invalidate
      // No HTML portátil, manter a mesma referência de cenário nos backups.
      img.src =
        key === ground ? document.querySelector<HTMLMetaElement>('#mapa-interno')?.content || key : key
      this.images.set(key, img)
    }
    return img.complete && img.naturalWidth ? img : null
  }
  tilt(value: boolean) {
    this.target = +value
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) this.cam.tilt = this.target
    this.last = performance.now()
    this.invalidate()
  }
  pin(at: Point) {
    this.pins.push({ at, time: performance.now() })
    this.invalidate()
  }
  private spot(t: Token) {
    const c = this.cam,
      p = c.screen(t)
    const r = c.k * t.size * 0.45
    return { ...p, base: p.y, y: p.y - r * 0.84 * c.tilt, r }
  }
  private token(t: Token, active: boolean) {
    const g = this.ctx,
      { x, y, r, base } = this.spot(t),
      tilt = this.cam.tilt
    if (x + r * 2 < 0 || x - r * 2 > this.cam.width || base + r * 2 < 0 || y - r * 2 > this.cam.height) return
    const edge = active ? '#f4c76d' : colors[t.side]
    const circle = (radius: number, stroke: string, w: number) => {
      g.beginPath()
      g.arc(x, y, radius, 0, 2 * Math.PI)
      g.lineWidth = w
      g.strokeStyle = stroke
      g.stroke()
    }
    g.save()
    g.shadowColor = '#060305dd'
    g.shadowBlur = r * 0.37
    g.shadowOffsetY = r * 0.16
    g.beginPath()
    g.ellipse(x, base + r * 0.11, r * 1.06, r * (0.95 - tilt * 0.61), 0, 0, Math.PI * 2)
    g.fillStyle = '#070507ce'
    g.fill()
    g.shadowOffsetY = 0
    g.shadowBlur = 0
    if (tilt > 0.1) {
      g.strokeStyle = edge
      g.lineWidth = 2
      g.stroke()
      g.beginPath()
      g.ellipse(x, base + r * 0.02, r * 1.06, r * (0.95 - tilt * 0.61), 0, 0, Math.PI * 2)
      g.fillStyle = '#19161a'
      g.fill()
      g.lineWidth = 1.4
      g.stroke()
    }
    if (active) {
      g.shadowColor = '#ffb22e'
      g.shadowBlur = r * 0.32
      circle(r * 1.16, '#ffd070', Math.max(1, r * 0.05))
      g.shadowBlur = 0
      for (let i = 0; i < 4; i++) {
        g.save()
        g.translate(x, y)
        g.rotate((i * Math.PI) / 2)
        g.translate(r * 1.16, 0)
        g.rotate(Math.PI / 4)
        g.fillStyle = '#ffeab1'
        g.fillRect(-r * 0.086, -r * 0.086, r * 0.172, r * 0.172)
        g.restore()
      }
    }
    g.beginPath()
    g.arc(x, y, r, 0, Math.PI * 2)
    g.fillStyle = '#191317'
    g.fill()
    const img = this.image(t.img || art)
    if (img) {
      g.save()
      g.clip()
      const w = t.img ? img.width : img.width / 3,
        h = t.img ? img.height : img.height / 2,
        a = Math.min(w, h)
      g.drawImage(
        img,
        (t.img ? 0 : (t.face % 3) * w) + (w - a) / 2,
        (t.img ? 0 : Math.floor(t.face / 3) * h) + (h - a) / 2,
        a,
        a,
        x - r,
        y - r,
        r * 2,
        r * 2,
      )
      g.restore()
    }
    circle(r, '#150e0a', Math.max(3, r * 0.15))
    circle(r, edge, Math.max(1.7, r * 0.075))
    circle(r * 0.91, '#ffebc480', 1)
    if (!t.hp) {
      circle(0.45 * r, '#230a10a0', 0.9 * r)
      this.tag('0 PV', x, y, 11, '#ffd2c2')
    }
    const nearTools = this.cam.width < 700 && x > 55 && x < 123 && Math.abs(this.cam.height / 2 - y) < 220
    const nameX = nearTools ? Math.max(x, 65 + Math.min(50, t.name.length * 3.1)) : x
    if (this.names && r > 13)
      this.tag(
        t.name,
        nameX,
        base + r * (1.05 - tilt * 0.54) + 8,
        clamp(r * 0.35, 10, 14),
        active ? '#ffe0a1' : '#fff8ed',
        active ? '#d7a558' : '#aa977a83',
      )
    g.restore()
  }
  private tag(msg: string, x: number, y: number, font: number, color: string, edge = '#9d7b4e') {
    const g = this.ctx
    g.font = '600 ' + font + 'px Montserrat'
    const max = Math.max(80, this.cam.k * 1.96),
      w = Math.min(max, g.measureText(msg).width) + 16,
      h = font + 9
    g.beginPath()
    g.roundRect(x - w / 2, y - h / 2, w, h, 5)
    g.fillStyle = '#100e12ed'
    g.fill()
    g.lineWidth = 1
    g.strokeStyle = edge
    g.stroke()
    g.fillStyle = color
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(msg, x, y + 0.5, max)
  }
  private render = (time: number) => {
    this.queued = false
    const c = this.cam,
      s = this.scene,
      g = this.ctx
    if (c.tilt !== this.target) {
      const step = clamp((time - this.last) / 255, 0, 1)
      c.tilt += clamp(this.target - c.tilt, -step, step)
      this.last = time
      this.invalidate()
    }
    const { width: w, height: h, k, sy } = c,
      p = c.screen({ x: 0, y: 0 })
    g.fillStyle = '#121319'
    g.fillRect(0, 0, w, h)
    const bg = this.image(s.bg)
    if (bg && (p.y > 0 || p.x > 0 || p.y + s.h * sy < h || p.x + s.w * k < w)) {
      g.save()
      g.globalAlpha = 0.24
      g.drawImage(bg, 0, 0, w, h)
      g.restore()
    }
    g.save()
    g.translate(p.x, p.y)
    g.scale(k, sy)
    if (bg) g.drawImage(bg, 0, 0, s.w, s.h)
    if (this.grid && sy > 7) {
      g.beginPath()
      for (let i = 1; i < s.w; i++) {
        g.moveTo(i, 0)
        g.lineTo(i, s.h)
      }
      for (let i = 1; i < s.h; i++) {
        g.moveTo(0, i)
        g.lineTo(s.w, i)
      }
      g.lineWidth = 1.8 / k
      g.strokeStyle = 'rgba(10,8,10,' + this.alpha * 0.8 + ')'
      g.stroke()
      g.lineWidth = 1 / k
      g.strokeStyle = 'rgba(250,237,211,' + this.alpha + ')'
      g.stroke()
    }
    for (const line of [...s.lines, this.drag?.line]) {
      if (!line?.length) continue
      g.beginPath()
      for (const a of line) g.lineTo(a.x, a.y)
      g.strokeStyle = '#ffd07c'
      g.lineWidth = 3 / k
      g.lineCap = g.lineJoin = 'round'
      g.stroke()
    }
    g.restore()
    const shade = g.createRadialGradient(w / 2, h / 2, h * 0.23, w / 2, h / 2, Math.hypot(w, h) * 0.51)
    shade.addColorStop(0, '#06051000')
    shade.addColorStop(1, '#08071473')
    g.fillStyle = shade
    g.fillRect(0, 0, w, h)
    const d = this.drag
    const tokens = s.tokens.map((t) => (t.id === d?.id && d.moved ? { ...t, ...d.to } : t))
    for (const t of tokens.sort((a, b) => a.y - b.y)) this.token(t, t.id === s.turn)
    if (d && (d.kind === 'rule' || (d.id && d.moved))) {
      const a = c.screen(d.from),
        b = c.screen(d.to)
      g.beginPath()
      g.moveTo(a.x, a.y)
      g.lineTo(b.x, b.y)
      g.lineWidth = 5
      g.strokeStyle = '#27131a'
      g.stroke()
      g.lineWidth = 2.5
      g.strokeStyle = '#ffd578'
      g.stroke()
      for (const pt of [a, b]) {
        g.beginPath()
        g.arc(pt.x, pt.y, 5, 0, 2 * Math.PI)
        g.fillStyle = '#ffdc8a'
        g.fill()
      }
      this.tag(
        distance(d.from, d.to).toLocaleString('pt-BR') + ' m',
        clamp(b.x, 55, w - 55),
        Math.max(22, b.y - k * 0.65 - 23),
        14,
        '#ffe2a3',
      )
    }
    this.pins = this.pins.filter((a) => time - a.time < 1400)
    for (const pin of this.pins) {
      const a = c.screen(pin.at),
        t = (time - pin.time) / 1400
      g.beginPath()
      g.arc(a.x, a.y, k * (0.15 + t * 1.3), 0, Math.PI * 2)
      g.lineWidth = 4
      g.strokeStyle = 'rgba(255,219,125,' + (1 - t) + ')'
      g.stroke()
    }
    if (this.pins.length) this.invalidate()
  }
  zoom(z: number, p = { x: this.cam.width / 2, y: this.cam.height / 2 }, at = this.cam.world(p)) {
    this.cam.zoom = clamp(z, 0.12, 5)
    this.cam.anchor(p, at, this.scene)
    this.invalidate()
    this.onZoom()
  }
  private hit(p: Point) {
    return [...this.scene.tokens]
      .sort((a, b) => b.y - a.y)
      .find((t) => {
        const q = this.spot(t)
        return Math.hypot(q.x - p.x, q.y - p.y) < q.r * 1.12
      })
  }
  cancel = () => {
    this.pointers.clear()
    this.drag = undefined
    this.pinch = undefined
    this.invalidate()
  }
  private bind() {
    const el = this.canvas,
      c = this.cam,
      pts = this.pointers
    const xy = (e: MouseEvent) => ({
      x: e.clientX - el.getBoundingClientRect().left,
      y: e.clientY - el.getBoundingClientRect().top,
    })
    const pair = () => {
      const [a, b] = [...pts.values()]
      return {
        dist: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
        mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
      }
    }
    el.oncontextmenu = (e) => e.preventDefault()
    el.onwheel = (e) => {
      e.preventDefault()
      this.zoom(c.zoom * Math.exp(-e.deltaY * 0.0014), xy(e))
    }
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId)
      const p = xy(e),
        at = c.world(p)
      pts.set(e.pointerId, p)
      if (pts.size > 1) {
        this.drag = undefined
        const { dist, mid } = pair()
        this.pinch = { dist, z: c.zoom, at: c.world(mid) }
        this.invalidate()
        return
      }
      let kind = e.button ? 'pan' : this.tool
      const t = kind === 'move' ? this.hit(p) : undefined
      if (kind === 'move' && !t) kind = 'pan'
      const from = t || (kind === 'rule' ? snap(this.scene, at) : at)
      this.drag = {
        kind,
        start: p,
        id: t?.id,
        from,
        to: from,
        moved: false,
        line: kind === 'draw' ? [at] : undefined,
      }
      this.invalidate()
    }
    el.onpointermove = (e) => {
      if (!pts.has(e.pointerId)) return
      const p = xy(e)
      pts.set(e.pointerId, p)
      if (this.pinch && pts.size === 2) {
        const { dist, mid } = pair()
        this.zoom((this.pinch.z * dist) / this.pinch.dist, mid, this.pinch.at)
        return
      }
      const d = this.drag
      if (!d) return
      if (!d.moved && Math.hypot(p.x - d.start.x, p.y - d.start.y) < 4) return
      d.moved = true
      const world = c.world(p)
      if (d.kind === 'pan') c.anchor(p, d.from, this.scene)
      if (d.kind === 'rule') d.to = snap(this.scene, world)
      if (d.id && this.allowed(d.id)) {
        const start = c.world(d.start)
        d.to = snap(
          this.scene,
          { x: d.from.x + world.x - start.x, y: d.from.y + world.y - start.y },
          (d.from as Token).size,
        )
      }
      if (d.line && d.line.length < 1500) d.line.push(world)
      this.invalidate()
    }
    el.onpointerup = (e) => {
      pts.delete(e.pointerId)
      const d = this.drag
      this.drag = undefined
      if (!pts.size) this.pinch = undefined
      if (!d) return
      this.invalidate()
      if (d.id) {
        if (!d.moved) this.onToken(d.from as Token)
        else if (this.allowed(d.id)) this.onMove(d.id, { x: d.to.x, y: d.to.y })
      }
      if (d.kind === 'pin') this.onPin(c.world(xy(e)))
      if (d.line && d.line.length > 1) this.onLine(d.line)
    }
    el.onpointercancel = this.cancel
    window.addEventListener('blur', this.cancel)
  }
}
