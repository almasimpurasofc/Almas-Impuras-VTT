import {
  createElement,
  Map as MapIcon,
  ChevronDown,
  ChevronUp,
  UserPlus,
  Settings,
  Crown,
  Swords,
  ChevronLeft,
  ChevronRight,
  Square,
  Box,
  Minus,
  Plus,
  Scan,
  Dices,
  MousePointer2,
  Hand,
  Ruler,
  Pencil,
  MapPin,
  Grid2x2,
  Undo2,
  X,
  Fullscreen,
} from 'lucide'
import { Board } from './board'
import {
  advance,
  initial,
  ordered,
  colors,
  art,
  snap,
  clamp,
  type Point,
  type Scene,
  type Token,
} from './model'
import { valid, load, save, picture, fromApp } from './save'
const icons = {
  Map: MapIcon,
  ChevronDown,
  ChevronUp,
  UserPlus,
  Settings,
  Crown,
  Swords,
  ChevronLeft,
  ChevronRight,
  Square,
  Box,
  Minus,
  Plus,
  Scan,
  Dices,
  MousePointer2,
  Hand,
  Ruler,
  Pencil,
  MapPin,
  Grid2x2,
  Undo2,
  X,
  Fullscreen,
}
const $ = <T extends HTMLElement = HTMLElement>(q: string) => document.querySelector<T>(q)!
const input = (id: string) => $<HTMLInputElement>('#' + id)
const esc = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
function svg() {
  for (const i of document.querySelectorAll<HTMLElement>('i[data-i]'))
    i.replaceWith(createElement(icons[i.dataset.i as keyof typeof icons]))
  for (const b of document.querySelectorAll<HTMLButtonElement>('button[title]'))
    b.setAttribute('aria-label', b.title)
}
const dialog = $<HTMLDialogElement>('dialog'),
  form = $<HTMLFormElement>('form')
let timer = 0
function toast(text: string) {
  const el = $('#toast')
  el.textContent = text
  el.hidden = false
  clearTimeout(timer)
  timer = window.setTimeout(() => (el.hidden = true), 3100)
}
function popup(title: string, body: string, submit?: () => void | Promise<void>) {
  dialog.close()
  form.oninput = null
  form.innerHTML = `<h2>${title}<button type="button" title="Fechar" id="close"><i data-i="X"></i></button></h2>${body}<p role="alert" id="error" hidden></p>`
  svg()
  $('#close').onclick = () => dialog.close()
  form.onsubmit = async (e) => {
    e.preventDefault()
    if (!submit) return
    const b = form.querySelector<HTMLButtonElement>('[type=submit]')
    if (b) b.disabled = true
    try {
      await submit()
    } catch (err) {
      error(err)
    } finally {
      if (b) b.disabled = false
    }
  }
  dialog.showModal()
}
function error(e: unknown) {
  $('#error').hidden = false
  $('#error').textContent = e instanceof Error ? e.message : String(e)
}
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close()
}
const field = (id: string, name: string, value: string | number, range = '') =>
  `<label>${name}<input id="${id}" value="${esc(String(value))}" ${range ? 'type="number" ' + range : 'maxlength="36"'} required></label>`
const upload = (id: string, name: string, accept = 'image/jpeg,image/png,image/webp,image/gif') =>
  `<label>${name}<input type="file" id="${id}" accept="${accept}"></label>`
const ok = (txt: string) => `<button type="submit" class="primary">${txt}</button>`
const act = (id: string) => $<HTMLButtonElement>('[data-action="' + id + '"]')
const avatar = (t: Token) =>
  `<span class="avatar" style="--rim:${colors[t.side]};background-image:url(${t.img || art});background-position:${(t.face % 3) * 50}% ${Math.floor(t.face / 3) * 100}%;${t.img ? 'background-position:center;background-size:cover' : ''}"></span>`
const params = new URLSearchParams(location.hash.slice(1))
const guest = params.has('convite')
let permitted = '',
  ws: WebSocket | undefined,
  online = 0,
  ready = false
let s = initial()
if (!guest)
  try {
    const old = await load()
    if (valid(old)) s = old
  } catch {
    toast('Armazenamento local indisponível. Exporte sua cena antes de sair.')
  }
if (guest) {
  s.tokens = []
  s.name = 'Conectando…'
  s.turn = ''
}
const board = new Board($<HTMLCanvasElement>('#board'), s)
const undo: Scene[] = []
const tools = [
  ['move', 'MousePointer2', 'Selecionar e mover (V)'],
  ['pan', 'Hand', 'Mover câmera (H)'],
  ['rule', 'Ruler', 'Medir distância (R)'],
  ['draw', 'Pencil', 'Desenhar (D)'],
  ['pin', 'MapPin', 'Sinalizar (P)'],
  [],
  ['grid', 'Grid2x2', 'Alternar grade (G)'],
  ['undo', 'Undo2', 'Desfazer (Ctrl+Z)'],
  ['full', 'Fullscreen', 'Tela cheia (F)'],
]
$('.tools').innerHTML = tools
  .map(([key, icon, title]) =>
    key ? `<button title="${title}" data-action="${key}"><i data-i="${icon}"></i></button>` : '<hr>',
  )
  .join('')
svg()
function update() {
  $('#titulo').textContent = s.name
  const list = ordered(s)
  $('#list').innerHTML =
    list
      .map(
        (t) =>
          `<button data-id="${esc(t.id)}" class="row ${s.turn === t.id ? 'current' : ''}" title="${esc(t.name)} · ${t.hp}/${t.max} PV">${avatar(t)}<div><b>${esc(t.name)}</b><small><i style="width:${clamp((t.hp / t.max) * 100, 0, 100)}%"></i></small></div><em>${t.ini}</em></button>`,
      )
      .join('') || '<p style="padding:0 15px">Sem participantes</p>'
  $('.turn strong').textContent = 'Rodada ' + s.round
  act('back').disabled = guest || !list.length || (s.round === 1 && list[0].id === s.turn)
  act('next').disabled = guest || !list.length
  act('undo').disabled = guest || !undo.length
  act('draw').disabled = guest
  act('add').disabled = guest
  act('map').disabled = guest
  act('add').setAttribute('aria-label', 'Adicionar token')
  act('grid').style.color = board.grid ? 'var(--gold)' : ''
  act('grid').setAttribute('aria-pressed', String(board.grid))
  board.invalidate()
}
function fold(v: boolean) {
  $('#tracker').classList.toggle('fold', v)
  $('#heading').setAttribute('aria-expanded', String(!v))
}
const compact = matchMedia('(max-width:850px), (max-height:510px)')
fold(compact.matches)
compact.onchange = () => fold(compact.matches)
function send(m: object) {
  if (ws?.readyState === 1) ws.send(JSON.stringify(m))
}
function changed(reset = false, delta?: object) {
  if (!ordered(s).some((t) => t.id === s.turn)) s.turn = ordered(s)[0]?.id || ''
  board.change(s, reset)
  update()
  if (!guest) {
    save(s).catch(() => toast('Erro ao salvar neste dispositivo. Exporte a cena.'))
    if (ready) send(delta || { type: 'scene', s })
  }
}
function commit(edit: (scene: Scene) => void, reset = false, delta?: object) {
  if (guest) return
  // As imagens são strings imutáveis. Não duplicar megabytes a cada movimento.
  const copy = { ...s, tokens: s.tokens.map((t) => ({ ...t })), lines: [...s.lines] }
  edit(copy)
  if (!delta && (!valid(copy) || JSON.stringify(copy).length > 7200000))
    throw Error('Limite da cena atingido. Reduza a imagem ou remova algumas peças.')
  undo.push(s)
  if (undo.length > 18) undo.shift()
  s = copy
  changed(reset, delta)
}
const find = (id: string) => s.tokens.find((t) => t.id === id)
function move(id: string, at: Point) {
  const t = find(id)
  if (!t) return
  const pos = snap(s, at, t.size)
  commit(
    (scene) =>
      Object.assign(
        scene.tokens.find((t) => t.id === id)!,
        pos,
      ),
    false,
    { type: 'moved', id, at: pos },
  )
}
board.allowed = (id) => !guest || (ready && permitted === id)
board.onMove = (id, at) => (guest ? send({ type: 'move', at }) : move(id, at))
board.onToken = (t) => {
  const live = find(t.id)
  if (live) editToken(live)
}
board.onLine = (l) => {
  try {
    commit((scene) => scene.lines.push(l))
  } catch {
    toast('Não há mais espaço para desenhos.')
  }
}
board.onPin = (at) => {
  if (!guest) board.pin(at)
  send({ type: 'pin', at })
}
const cam = board.cam
board.onZoom = () => (act('reset').textContent = Math.round(cam.zoom * 100) + '%')
function tool(key: string) {
  board.tool = key
  board.cancel()
  for (const [k] of tools.slice(0, 5)) act(k).classList.toggle('active', k === key)
  $('#board').style.cursor = key === 'pan' ? 'grab' : key === 'move' ? 'default' : 'crosshair'
  const tips: Record<string, string> = {
    rule: 'Arraste para medir · 1 casa = 1,5 m',
    draw: 'Arraste para desenhar · Esc para sair',
    pin: 'Toque para sinalizar · Esc para sair',
    pan: 'Arraste para mover a câmera',
  }
  $('#hint').textContent = tips[key] || ''
  $('#hint').hidden = !tips[key]
}
function view(tilt: boolean) {
  board.tilt(tilt)
  act('flat').classList.toggle('active', !tilt)
  act('tilt').classList.toggle('active', tilt)
  for (const k of ['flat', 'tilt'])
    act(k).setAttribute('aria-pressed', String(act(k).classList.contains('active')))
}
function editToken(old?: Token, data?: Partial<Token>) {
  const t: Token = old || {
    ...snap(s, cam),
    id: crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'),
    face: 5,
    name: '',
    size: 1,
    hp: 10,
    max: 10,
    mp: 0,
    mmax: 0,
    side: 0,
    ini: -99,
    ...data,
  }
  if (guest) {
    popup(
      esc(t.name),
      `<p>${t.hp} / ${t.max} PV · ${t.mp} / ${t.mmax} PM</p><p>${permitted === t.id ? 'Você controla esta peça.' : 'Peça de outro participante.'}</p>`,
    )
    return
  }
  let face = t.face,
    custom = t.img
  const stat = 'min="0" max="99999"'
  popup(
    old ? 'Editar token' : 'Adicionar token',
    `
 <div class="portraits">${Array.from({ length: 6 }, (_, i) => `<button type="button" data-face="${i}" aria-label="Retrato ${i + 1}" class="${!custom && i === face ? 'selected' : ''}">${avatar({ ...t, img: undefined, face: i })}</button>`).join('')}</div>
 ${upload('foto', custom ? 'Trocar imagem personalizada' : 'Ou usar imagem do dispositivo')}
 ${field('name', 'Nome', t.name)}
 <div class="line"><label>Cor do aro<select id="rim">${['Azul', 'Vermelho', 'Dourado', 'Violeta', 'Verde'].map((v, i) => `<option value="${i}" ${t.side === i ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
 ${field('size', 'Casas', t.size, 'min="1" max="' + Math.min(4, s.w, s.h) + '"')}</div>
 <div class="line">${field('hp', 'PV', t.hp, stat)}${field('max', 'PV máx.', t.max, 'min="1" max="99999"')}${field('mp', 'PM', t.mp, stat)}${field('mmax', 'PM máx.', t.mmax, stat)}</div>
 <div class="line"><label class="check"><input type="checkbox" id="participa" ${t.ini !== -99 ? 'checked' : ''}>Iniciativa</label>${field('ini', 'Resultado', t.ini === -99 ? 0 : t.ini, 'min="-98" max="999"')}</div>
 ${ok(old ? 'Salvar alterações' : 'Colocar no mapa')}
 ${old ? '<button type="button" id="delete" class="danger">Remover token</button>' : '<button type="button" id="import">Importar Ficha ou Bestiário</button>'}`,
    async () => {
      const file = input('foto').files?.[0],
        name = input('name').value.trim()
      if (!name) throw Error('Informe o nome do token.')
      const max = +input('max').value,
        mmax = +input('mmax').value,
        size = +input('size').value
      const next = {
        ...t,
        name,
        face,
        side: +input('rim').value,
        size,
        ...snap(s, t, size),
        max,
        mmax,
        hp: Math.min(max, +input('hp').value),
        mp: Math.min(mmax, +input('mp').value),
        ini: input('participa').checked ? +input('ini').value : -99,
        img: file ? await picture(file, 512) : custom,
      }
      if (!old) {
        // Evitar colocar a segunda peça sobre a primeira quando o centro está ocupado.
        const occupied = (p: Point) =>
          s.tokens.some(
            (q) => Math.abs(q.x - p.x) < (q.size + size) / 2 && Math.abs(q.y - p.y) < (q.size + size) / 2,
          )
        if (occupied(next)) {
          const cells: Point[] = []
          for (let x = size / 2; x <= s.w - size / 2; x++)
            for (let y = size / 2; y <= s.h - size / 2; y++) cells.push({ x, y })
          const near = (a: Point) => Math.hypot(a.x - next.x, a.y - next.y)
          const pos = cells.sort((a, b) => near(a) - near(b)).find((a) => !occupied(a))
          if (pos) Object.assign(next, pos)
        }
      }
      commit((sc) => {
        if (old) sc.tokens = sc.tokens.map((q) => (q.id === old.id ? next : q))
        else sc.tokens.push(next)
      })
      dialog.close()
      tool('move')
    },
  )
  for (const b of form.querySelectorAll<HTMLButtonElement>('[data-face]'))
    b.onclick = () => {
      face = Number(b.dataset.face)
      custom = undefined
      input('foto').value = ''
      form.querySelector('.selected')?.classList.remove('selected')
      b.classList.add('selected')
    }
  input('foto').onchange = () => form.querySelector('.selected')?.classList.remove('selected')
  if (old)
    $('#delete').onclick = () => {
      commit((sc) => (sc.tokens = sc.tokens.filter((q) => q.id !== old.id)))
      dialog.close()
      toast('Token removido. Use Desfazer para recuperar.')
    }
  else $('#import').onclick = importActor
}
function importActor() {
  popup(
    'Importar ficha',
    `<p>Escolha um JSON exportado da Ficha ou do Bestiário. Vamos copiar nome, retrato disponível, PV e PM. O original permanece independente.</p>${upload('json', 'Ficha de mesa (.json)', '.json')}<div id="choices"></div>`,
  )
  input('json').onchange = async () => {
    try {
      const file = input('json').files?.[0]
      if (!file) return
      if (file.size > 15e6) throw Error('Arquivo grande demais.')
      const list = fromApp(JSON.parse(await file.text()))
      if (!list.length) throw Error('Nenhuma ficha de mesa encontrada.')
      if (list.length === 1) return editToken(undefined, list[0])
      $('#choices').replaceChildren()
      for (const actor of list) {
        const b = document.createElement('button')
        b.type = 'button'
        b.textContent = actor.name!
        b.onclick = () => editToken(undefined, actor)
        $('#choices').append(b)
      }
    } catch (e) {
      error(e)
    }
  }
}

function mapMenu() {
  popup(
    'Cenário',
    `${field('title', 'Nome da cena', s.name)}
 ${upload('mapFile', 'Substituir mapa · PNG, JPEG, WebP ou GIF estático')}
 <div class="line">${field('cols', 'Colunas', s.w, 'min="4" max="200"')}${field('rows', 'Linhas', s.h, 'min="4" max="200"')}</div>
 <p>Uma casa equivale a 1,5 m. Ajuste as colunas e linhas à proporção do mapa.</p>
 <label class="check"><input id="clear" type="checkbox">Retirar tokens e desenhos ao aplicar</label>
 ${ok('Aplicar cenário')}
 <div class="line"><button type="button" id="export">Exportar cena</button><button type="button" id="restore">Abrir cena</button></div>
 <input hidden type="file" accept=".json" id="session">
 <button type="button" id="demo">Restaurar demonstração</button>`,
    async () => {
      const w = +input('cols').value,
        h = +input('rows').value,
        name = input('title').value.trim(),
        file = input('mapFile').files?.[0]
      if (!name) throw Error('Informe o nome do cenário.')
      const bg = file ? await picture(file, 2560) : s.bg
      commit((sc) => {
        Object.assign(sc, { name, bg, w, h })
        if (input('clear').checked) Object.assign(sc, { tokens: [], lines: [], round: 1 })
        for (const t of sc.tokens) Object.assign(t, snap(sc, t, t.size))
      }, true)
      dialog.close()
    },
  )
  $('#demo').onclick = () => {
    if (confirm('Substituir a cena pela demonstração?')) {
      commit((sc) => Object.assign(sc, initial()), true)
      dialog.close()
    }
  }
  $('#export').onclick = () => {
    const a = document.createElement('a')
    a.download = s.name + '.json'
    a.href = URL.createObjectURL(new Blob([JSON.stringify(s)], { type: 'application/json' }))
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  }
  $('#restore').onclick = () => input('session').click()
  input('session').onchange = async () => {
    try {
      const file = input('session').files?.[0]
      if (!file) return
      if (file.size > 8e6) throw Error()
      const sc = JSON.parse(await file.text())
      if (!valid(sc)) throw Error()
      if (confirm('Abrir a cena selecionada no lugar da atual?')) {
        commit((c) => Object.assign(c, sc), true)
        dialog.close()
      }
    } catch {
      error('Arquivo de cena inválido ou grande demais.')
    }
  }
}
function prefs() {
  popup(
    'Configurações',
    `
 <label class="check"><input type="checkbox" id="show" ${board.grid ? 'checked' : ''}>Mostrar grade</label>
 <label>Opacidade da grade<input type="range" min=".05" max=".9" step=".01" id="alpha" value="${board.alpha}"></label>
 <label class="check"><input type="checkbox" id="tags" ${board.names ? 'checked' : ''}>Exibir nomes no mapa</label>
 <button type="button" id="center">Enquadrar mapa</button>
 <button type="button" id="more">Ajuda e atalhos</button>
 <p>Almas Impuras · Mesa Virtual 0.1.0</p>${ok('Concluir')}`,
    () => dialog.close(),
  )
  form.oninput = () => {
    if (!$('#alpha')) return
    board.alpha = +input('alpha').value
    board.grid = input('show').checked
    board.names = input('tags').checked
    update()
    preferences()
  }
  $('#more').onclick = help
  $('#center').onclick = () => {
    action('fit')
    dialog.close()
  }
}
function preferences() {
  try {
    localStorage.setItem(
      'ai-vtt-view',
      JSON.stringify([board.grid, board.names, board.alpha, act('tilt').classList.contains('active')]),
    )
  } catch {}
}
function help() {
  popup(
    'Ajuda e atalhos',
    `<p><b>Selecionar (V)</b> · Toque no token para editar ou arraste para movê-lo. Arraste o terreno para explorar e use a roda ou a pinça para aproximar.</p>
 <p><b>Régua (R)</b> · Segure e arraste. Cada casa mede 1,5 m. Diagonais alternam 1,5 e 3 m. Ao soltar, a régua desaparece.</p>
 <p><b>Iniciativa</b> · Toque em um nome para centralizar a câmera. As setas avançam e voltam turnos. Edite o token para entrar ou sair.</p>
 <p><b>H</b> câmera · <b>D</b> desenhar · <b>P</b> sinalizar · <b>G</b> grade · <b>F</b> tela cheia · <b>Ctrl+Z</b> desfazer · <b>Esc</b> selecionar.</p>
 <p>A cena do mestre fica salva neste navegador. Exporte uma cópia no menu do cenário. O modo 2.5D inclina o plano e mantém as peças de pé.</p>`,
  )
}
function roll(sides: number, name = 'Mestre') {
  const msg = `${name} · d${sides} → ${1 + Math.floor(Math.random() * sides)}`
  if ($('#result')) $('#result').textContent = msg
  else toast(msg)
  send({ type: 'dice', msg })
}
function dice() {
  popup(
    'Dados',
    `<div class="rolls">${[4, 6, 8, 10, 12, 20].map((n) => `<button type="button" data-die="${n}">d${n}</button>`).join('')}</div><output id="result">Escolha um dado</output>`,
  )
  for (const b of form.querySelectorAll<HTMLButtonElement>('[data-die]'))
    b.onclick = () => {
      const sides = Number(b.dataset.die)
      if (guest) send({ type: 'roll', sides })
      else roll(sides)
    }
}
function room() {
  if (guest) {
    popup(
      'Mesa compartilhada',
      `<p>${permitted ? 'Você controla ' + esc(find(permitted)?.name || 'um token') + '.' : 'Você está assistindo à mesa.'}</p>
  <button type="button" id="leave">Voltar à mesa local</button>`,
    )
    $('#leave').onclick = () => {
      location.hash = ''
      location.reload()
    }
    return
  }
  if (location.protocol === 'file:') {
    popup(
      'Mesa local',
      '<p>Para convidar jogadores, inicie o servidor do projeto e abra a mesa pelo endereço dele. Você pode levar esta cena usando Exportar cena.</p>',
    )
    return
  }
  if (!ready) {
    popup(
      'Convidar jogadores',
      `<p>Abra uma sala temporária para compartilhar a cena e distribuir o controle das peças. O mestre deve manter esta aba aberta.</p><p>Os convidados precisam ter acesso ao mesmo servidor. A prévia pessoal aceita apenas a sua conta.</p>
  ${ok('Abrir sala')}`,
      () => {
        connect()
        $('#error').hidden = false
        $('#error').textContent = 'Abrindo sala…'
      },
    )
    return
  }
  popup(
    'Convidar jogadores',
    `<p id="count">${online} conectado(s)</p><label>Controle do convidado<select id="grant"><option value="">Somente observar</option>${s.tokens.map((t) => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')}</select></label>
 <p>Quem tiver o link poderá ver a cena e mover a peça escolhida. Ao encerrar a sala, todos os links expiram.</p>
 ${ok('Gerar link')}<div id="link"></div><button type="button" class="danger" id="end">Encerrar sala</button>`,
    () => send({ type: 'invite', token: input('grant').value }),
  )
  input('grant').onchange = () => $('#link').replaceChildren()
  $('#end').onclick = () => {
    ws?.close()
    dialog.close()
  }
}
function connect() {
  if (ws && ws.readyState <= 1) return
  const sock = (ws = new WebSocket(
    (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/mesa',
  ))
  sock.onopen = () => send(guest ? { type: 'join', key: params.get('convite') } : { type: 'create' })
  sock.onmessage = (e) => {
    const m = JSON.parse(e.data)
    if (m.type === 'ready') {
      ready = true
      room()
    }
    if (m.type === 'joined') {
      ready = true
      permitted = m.token
      toast('Você entrou na mesa.')
    }
    if (m.type === 'sync') send({ type: 'scene', s })
    if (m.type === 'count' || m.type === 'sync') {
      online = m.count
      if ($('#count')) $('#count').textContent = online + ' conectado(s)'
    }
    if (m.type === 'scene' && guest && valid(m.s)) {
      s = m.s
      board.change(s)
      update()
    }
    if (m.type === 'link' && $('#link')) {
      $('#link').innerHTML =
        '<input readonly id="url" aria-label="Link"><button type="button" id="copy">Copiar link</button>'
      input('url').value = location.href.split('#')[0] + '#convite=' + m.key
      $('#copy').onclick = async () => {
        input('url').select()
        try {
          await navigator.clipboard.writeText(input('url').value)
          $('#copy').textContent = 'Copiado'
        } catch {
          input('url').focus()
        }
      }
    }
    if (m.type === 'move' && !guest) move(m.token, m.at)
    if (m.type === 'moved' && guest) {
      const t = find(m.id)
      if (t) {
        Object.assign(t, m.at)
        board.invalidate()
      }
    }
    if (m.type === 'pin') {
      board.pin(m.at)
      if (!guest) send(m)
    }
    if (m.type === 'roll' && !guest) roll(m.sides, find(m.token)?.name || 'Observador')
    if (m.type === 'dice' && guest) {
      if ($('#result')) $('#result').textContent = m.msg
      else toast(m.msg)
    }
    $('#invite span').textContent = guest ? 'Sala' : 'Sala · ' + online
  }
  sock.onclose = () => {
    if (ws !== sock) return
    const was = ready
    ws = undefined
    online = 0
    ready = false
    permitted = ''
    $('#invite span').textContent = guest ? 'Desconectado' : 'Convidar'
    if (guest) {
      s.name = 'Desconectado'
      update()
      room()
      form.querySelector('p')!.textContent = 'Sala encerrada ou convite indisponível.'
    } else if (was) {
      dialog.close()
      toast('Sala encerrada. A cena continua salva localmente.')
    } else if (dialog.open) error('Servidor de salas indisponível. Use npm start no servidor do VTT.')
  }
}
function action(key: string) {
  if (guest && ['draw', 'undo', 'add', 'next', 'back', 'map'].includes(key)) return
  switch (key) {
    case 'move':
    case 'draw':
    case 'pan':
    case 'pin':
    case 'rule':
      tool(key)
      break
    case 'grid':
      board.grid = !board.grid
      preferences()
      update()
      break
    case 'undo':
      if (undo.length) {
        s = undo.pop()!
        changed()
        toast('Ação desfeita.')
      }
      break
    case 'full':
      if (document.fullscreenElement) document.exitFullscreen()
      else if (document.fullscreenEnabled)
        document.documentElement.requestFullscreen().catch(() => toast('Tela cheia indisponível.'))
      else toast('Tela cheia indisponível neste navegador.')
      break
    case 'map':
      mapMenu()
      break
    case 'settings':
      prefs()
      break
    case 'help':
      help()
      break
    case 'room':
      room()
      break
    case 'fold':
      fold(!$('#tracker').classList.contains('fold'))
      break
    case 'next':
    case 'back':
      commit((sc) => advance(sc, key === 'next' ? 1 : -1))
      break
    case 'flat':
    case 'tilt':
      view(key === 'tilt')
      preferences()
      break
    case 'down':
    case 'up':
      board.zoom(cam.zoom * (key === 'up' ? 1.2 : 1 / 1.2))
      break
    case 'reset':
    case 'fit':
      cam.center(s, key === 'fit')
      board.onZoom()
      board.invalidate()
      break
    case 'dice':
      dice()
      break
    case 'add':
      editToken()
      break
  }
}
document.addEventListener('click', (e) => {
  const b = (e.target as Element).closest('button')
  if (!b) return
  if (b.dataset.action) action(b.dataset.action)
  if (b.dataset.id) {
    const t = find(b.dataset.id)
    if (t) {
      cam.x = t.x
      cam.y = t.y
      board.invalidate()
      if (innerWidth <= 850) fold(true)
    }
  }
})
document.onkeydown = (e) => {
  if (dialog.open || e.altKey) return
  if (e.ctrlKey || e.metaKey) {
    if (e.key.toLowerCase() === 'z') {
      e.preventDefault()
      action('undo')
    }
    return
  }
  const keys: Record<string, string> = {
    v: 'move',
    escape: 'move',
    h: 'pan',
    r: 'rule',
    p: 'pin',
    d: 'draw',
    g: 'grid',
    f: 'full',
    '+': 'up',
    '-': 'down',
  }
  action(keys[e.key.toLowerCase()])
}
let tilted = false
try {
  const pref = JSON.parse(localStorage.getItem('ai-vtt-view') || 'null')
  if (pref) [board.grid, board.names, board.alpha, tilted] = pref
} catch {}
tool('move')
view(tilted)
update()
if (guest) {
  $('#role').style.display = 'none'
  connect()
}
