const KEY = 'tb-dashboard-key'
const RANGE_KEY = 'tb-dashboard-range'
const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
const $ = (id) => document.getElementById(id)
const fmt = new Intl.NumberFormat('en')
const SVG = 'http://www.w3.org/2000/svg'

let days = Number(localStorage.getItem(RANGE_KEY)) || 7
let timer = null
let lastData = null

/* ---------- helpers ---------- */
function el(tag, attrs = {}, text) {
  const node = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v)
  if (text !== undefined) node.textContent = text
  return node
}

function svg(tag, attrs = {}) {
  const node = document.createElementNS(SVG, tag)
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v)
  return node
}

function compact(n) {
  if (n >= 10000) return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
  return fmt.format(n)
}

function timeAgo(iso) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000)
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)} min ago`
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`
  return new Date(iso).toLocaleDateString('en', { day: 'numeric', month: 'short' })
}

function setDelta(id, now, before) {
  const node = $(id)
  node.className = 'delta'
  if (!before && !now) return (node.textContent = 'No data yet')
  if (!before) return (node.textContent = 'No data in the previous period')
  const change = ((now - before) / before) * 100
  const rounded = Math.round(change)
  node.classList.add(rounded > 0 ? 'up' : rounded < 0 ? 'down' : 'flat')
  const arrow = rounded > 0 ? '▲' : rounded < 0 ? '▼' : '•'
  node.textContent = `${arrow} ${Math.abs(rounded)}% vs previous ${days === 1 ? '24h' : `${days} days`}`
}

/* ---------- auth ---------- */
function showLogin(message) {
  clearInterval(timer)
  $('app').hidden = true
  $('login').hidden = false
  const err = $('login-error')
  err.hidden = !message
  err.textContent = message || ''
  $('password').focus()
}

async function load({ quiet = false } = {}) {
  const key = sessionStorage.getItem(KEY)
  if (!key) return showLogin()
  const btn = $('refresh')
  btn.classList.add('spin')
  try {
    const res = await fetch(`/api/stats?days=${days}&tz=${encodeURIComponent(tz)}`, {
      headers: { authorization: `Bearer ${key}` },
      cache: 'no-store',
    })
    const data = await res.json().catch(() => ({}))
    if (res.status === 401 || res.status === 503) {
      sessionStorage.removeItem(KEY)
      return showLogin(data.error || 'Please sign in again.')
    }
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`)
    $('login').hidden = true
    $('app').hidden = false
    lastData = data
    render(data)
    $('updated').textContent = `Updated ${new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })} · times in ${tz} · refreshes every minute`
  } catch (error) {
    if (!quiet) $('updated').textContent = `Could not load data: ${error.message}`
  } finally {
    btn.classList.remove('spin')
  }
}

$('login-form').addEventListener('submit', async (event) => {
  event.preventDefault()
  const button = event.currentTarget.querySelector('button')
  button.disabled = true
  sessionStorage.setItem(KEY, $('password').value)
  await load()
  button.disabled = false
  if (!$('app').hidden) startTimer()
})

$('logout').addEventListener('click', () => {
  sessionStorage.removeItem(KEY)
  $('password').value = ''
  showLogin()
})

$('refresh').addEventListener('click', () => load())

/* ---------- range ---------- */
const rangeButtons = [...$('range').querySelectorAll('button')]
function syncRange() {
  rangeButtons.forEach((b) => b.setAttribute('aria-checked', String(Number(b.dataset.days) === days)))
}
rangeButtons.forEach((b) =>
  b.addEventListener('click', () => {
    days = Number(b.dataset.days)
    localStorage.setItem(RANGE_KEY, String(days))
    syncRange()
    load()
  }),
)

function startTimer() {
  clearInterval(timer)
  timer = setInterval(() => !document.hidden && load({ quiet: true }), 60000)
}

/* ---------- rendering ---------- */
function render(d) {
  $('live-count').textContent = fmt.format(d.liveVisitors)
  $('kpi-visitors').textContent = compact(d.totals.visitors)
  $('kpi-views').textContent = compact(d.totals.views)
  const ppv = d.totals.visitors ? d.totals.views / d.totals.visitors : 0
  const prevPpv = d.previous.visitors ? d.previous.views / d.previous.visitors : 0
  $('kpi-ppv').textContent = ppv ? ppv.toFixed(2) : '–'
  setDelta('delta-visitors', d.totals.visitors, d.previous.visitors)
  setDelta('delta-views', d.totals.views, d.previous.views)
  setDelta('delta-ppv', ppv, prevPpv)
  const top = d.pages[0]
  $('kpi-top').textContent = top ? top.label : '–'
  $('kpi-top').title = top ? top.label : ''
  $('kpi-top-sub').textContent = top ? `${fmt.format(top.views)} views · ${fmt.format(top.visitors)} visitors` : 'No visits yet'

  renderChart(d)
  renderBars('pages', d.pages, { mono: true, showViews: true })
  renderBars('referrers', d.referrers)
  renderBars('countries', d.countries)
  renderBars('browsers', d.browsers)
  renderDevices(d.devices)
  renderRecent(d.recent)
}

function renderBars(id, rows, { mono = false, showViews = false } = {}) {
  const list = $(id)
  list.replaceChildren()
  if (!rows.length) return list.append(el('li', { class: 'empty' }, 'Nothing recorded in this period yet.'))
  const metric = (r) => (showViews ? r.views : r.visitors)
  const max = Math.max(...rows.map(metric), 1)
  for (const row of rows) {
    const li = el('li')
    li.style.setProperty('--w', `${(metric(row) / max) * 100}%`)
    li.title = row.label
    li.append(el('span', { class: `label${mono ? ' mono' : ''}` }, row.label))
    const value = el('span', { class: 'value' }, fmt.format(metric(row)))
    if (showViews) value.append(el('small', {}, fmt.format(row.visitors)))
    li.append(value)
    list.append(li)
  }
}

const DEVICE_COLORS = { Desktop: '#1fd16b', Mobile: '#7cf0b0', Tablet: '#ff3347' }
function renderDevices(rows) {
  const box = $('devices')
  box.replaceChildren()
  const legend = box.nextElementSibling?.classList.contains('stack-legend') ? box.nextElementSibling : null
  legend?.remove()
  const total = rows.reduce((s, r) => s + r.visitors, 0)
  const lg = el('div', { class: 'stack-legend' })
  if (!total) {
    lg.append(el('span', { class: 'muted' }, 'No visits yet.'))
  }
  for (const row of rows) {
    const color = DEVICE_COLORS[row.label] || '#8fb19c'
    const pct = total ? (row.visitors / total) * 100 : 0
    const seg = el('span', { title: `${row.label}: ${Math.round(pct)}%` })
    seg.style.width = `${pct}%`
    seg.style.background = color
    box.append(seg)
    const item = el('span')
    const sw = el('i', { class: 'sw' })
    sw.style.background = color
    item.append(sw, document.createTextNode(`${row.label} `), el('b', {}, `${Math.round(pct)}%`))
    lg.append(item)
  }
  box.after(lg)
}

function renderRecent(rows) {
  const list = $('recent')
  list.replaceChildren()
  if (!rows.length) return list.append(el('li', { class: 'empty' }, 'No visits recorded yet.'))
  for (const r of rows) {
    const li = el('li')
    li.append(el('span', { class: 'path', title: r.path }, r.path), el('span', { class: 'time' }, timeAgo(r.at)))
    const meta = [r.country || 'Unknown location', r.device, r.referrer ? `from ${r.referrer}` : 'direct'].join(' · ')
    li.append(el('span', { class: 'meta' }, meta))
    list.append(li)
  }
}

/* ---------- chart ---------- */
function bucketKey(date, hourly) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23',
    }).formatToParts(date).map((x) => [x.type, x.value]),
  )
  return `${p.year}-${p.month}-${p.day}T${hourly ? p.hour : '00'}:00`
}

function buildSeries(d) {
  const hourly = d.range.hourly
  const byKey = new Map(d.series.map((s) => [s.bucket, s]))
  const keys = []
  const end = new Date(d.range.end).getTime()
  for (let t = new Date(d.range.start).getTime(); t <= end; t += 3600000) {
    const k = bucketKey(new Date(t), hourly)
    if (keys[keys.length - 1] !== k) keys.push(k)
  }
  const endKey = bucketKey(new Date(end), hourly)
  if (keys[keys.length - 1] !== endKey) keys.push(endKey)
  // Drop the partial first bucket for daily ranges so the chart shows exactly N days.
  if (!hourly && keys.length > d.range.days) keys.splice(0, keys.length - d.range.days)
  return keys.map((k) => ({ key: k, views: byKey.get(k)?.views || 0, visitors: byKey.get(k)?.visitors || 0 }))
}

function labelFor(key, hourly, long = false) {
  const [date, time] = key.split('T')
  const [y, m, dd] = date.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, dd, 12))
  const day = dt.toLocaleDateString('en', { timeZone: 'UTC', day: 'numeric', month: 'short', ...(long && { weekday: 'short' }) })
  if (!hourly) return day
  return long ? `${day}, ${time}` : time
}

function niceMax(v) {
  if (v <= 4) return 4
  const pow = 10 ** Math.floor(Math.log10(v))
  const steps = [1, 2, 2.5, 5, 10]
  for (const s of steps) if (s * pow >= v) return s * pow
  return 10 * pow
}

function renderChart(d) {
  const box = $('chart')
  const data = buildSeries(d)
  const hourly = d.range.hourly
  const W = box.clientWidth || 800
  const H = box.clientHeight || 280
  const m = { t: 10, r: 8, b: 26, l: 40 }
  const iw = W - m.l - m.r
  const ih = H - m.t - m.b
  const max = niceMax(Math.max(...data.map((p) => p.views), 1))
  const step = iw / data.length
  const x = (i) => m.l + step * i + step / 2
  const y = (v) => m.t + ih - (v / max) * ih

  const root = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `Page views and visitors over the last ${hourly ? '24 hours' : `${d.range.days} days`}` })
  const defs = svg('defs')
  const grad = svg('linearGradient', { id: 'visitorsFill', x1: 0, y1: 0, x2: 0, y2: 1 })
  grad.append(svg('stop', { offset: '0%', 'stop-color': '#7cf0b0', 'stop-opacity': 0.25 }), svg('stop', { offset: '100%', 'stop-color': '#7cf0b0', 'stop-opacity': 0 }))
  defs.append(grad)
  root.append(defs)

  const axis = svg('g', { class: 'axis' })
  for (let i = 0; i <= 4; i++) {
    const v = (max / 4) * i
    const yy = y(v)
    axis.append(svg('line', { class: 'gridline', x1: m.l, x2: W - m.r, y1: yy, y2: yy }))
    const t = svg('text', { x: m.l - 8, y: yy + 4, 'text-anchor': 'end' })
    t.textContent = compact(v)
    axis.append(t)
  }
  const every = Math.max(1, Math.ceil(data.length / Math.floor(iw / 70)))
  data.forEach((p, i) => {
    if ((data.length - 1 - i) % every) return
    const t = svg('text', { x: x(i), y: H - 6, 'text-anchor': 'middle' })
    t.textContent = labelFor(p.key, hourly)
    axis.append(t)
  })
  root.append(axis)

  const bw = Math.max(2, Math.min(28, step * 0.62))
  const bars = data.map((p, i) => {
    const h = Math.max(p.views ? 2 : 0, ih - (y(p.views) - m.t))
    const r = svg('rect', { class: 'bar', x: x(i) - bw / 2, y: m.t + ih - h, width: bw, height: h, rx: Math.min(4, bw / 3) })
    root.append(r)
    return r
  })

  const pts = data.map((p, i) => `${x(i)},${y(p.visitors)}`)
  root.append(svg('path', { class: 'area', d: `M${x(0)},${y(0)} L${pts.join(' L')} L${x(data.length - 1)},${y(0)} Z` }))
  root.append(svg('path', { class: 'line', d: `M${pts.join(' L')}` }))

  const cursor = svg('line', { class: 'cursor', y1: m.t, y2: m.t + ih, visibility: 'hidden' })
  const dot = svg('circle', { class: 'dot', r: 4, visibility: 'hidden' })
  root.append(cursor, dot)

  const hit = svg('rect', { x: m.l, y: m.t, width: iw, height: ih, fill: 'transparent' })
  root.append(hit)
  const tip = $('tooltip')
  let active = -1
  const move = (event) => {
    const rect = root.getBoundingClientRect()
    const px = ((event.clientX - rect.left) / rect.width) * W
    const i = Math.min(data.length - 1, Math.max(0, Math.floor((px - m.l) / step)))
    if (i !== active) {
      bars[active]?.classList.remove('on')
      bars[i].classList.add('on')
      active = i
    }
    const p = data[i]
    cursor.setAttribute('x1', x(i)); cursor.setAttribute('x2', x(i)); cursor.setAttribute('visibility', 'visible')
    dot.setAttribute('cx', x(i)); dot.setAttribute('cy', y(p.visitors)); dot.setAttribute('visibility', 'visible')
    tip.replaceChildren(el('strong', {}, labelFor(p.key, hourly, true)))
    tip.append(el('div', {}, ''), el('div', {}, ''))
    tip.children[1].append(el('b', {}, fmt.format(p.views)), document.createTextNode(' page views'))
    tip.children[2].append(el('b', {}, fmt.format(p.visitors)), document.createTextNode(' visitors'))
    tip.hidden = false
    tip.style.left = `${rect.left + (x(i) / W) * rect.width}px`
    tip.style.top = `${rect.top + (Math.min(y(p.views), y(p.visitors)) / H) * rect.height}px`
  }
  const leave = () => {
    tip.hidden = true
    bars[active]?.classList.remove('on')
    active = -1
    cursor.setAttribute('visibility', 'hidden')
    dot.setAttribute('visibility', 'hidden')
  }
  hit.addEventListener('pointermove', move)
  hit.addEventListener('pointerleave', leave)

  box.replaceChildren(root)
}

let resizeTimer
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer)
  resizeTimer = setTimeout(() => lastData && renderChart(lastData), 150)
})

/* ---------- boot ---------- */
syncRange()
if (sessionStorage.getItem(KEY)) {
  load().then(() => !$('app').hidden && startTimer())
} else {
  showLogin()
}
