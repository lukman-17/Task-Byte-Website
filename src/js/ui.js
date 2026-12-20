import { site, sheetsUrl } from './config.js'

const reduce = document.documentElement.classList.contains('reduce-motion')
const finePointer = window.matchMedia('(pointer: fine)').matches

export function initPreloader() {
  const el = document.getElementById('preloader')
  if (!el) return
  if (reduce) {
    el.remove()
    return
  }
  window.setTimeout(() => {
    el.classList.add('is-done')
    window.setTimeout(() => el.remove(), 480)
  }, 700)
}

export function initTheme() {
  const button = document.getElementById('theme-toggle')
  if (!button) return
  const sync = () => {
    const dark = document.documentElement.classList.contains('dark')
    button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme')
    button.setAttribute('aria-pressed', dark ? 'true' : 'false')
  }
  sync()
  button.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark')
    localStorage.setItem('tb-theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light')
    sync()
  })
}

export function initHeader() {
  const header = document.getElementById('site-header')
  if (!header) return
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  const path = window.location.pathname.endsWith('index.html')
    ? window.location.pathname.replace(/index\.html$/, '')
    : window.location.pathname
  document.querySelectorAll('[data-nav]').forEach((link) => {
    if (link.getAttribute('data-nav') === path) link.setAttribute('aria-current', 'page')
  })
  if (path.startsWith('/services/')) {
    document.querySelector('[data-nav-parent="services"]')?.setAttribute('aria-current', 'page')
  }
}

export function initTyping() {
  const slot = document.getElementById('typed')
  if (!slot || reduce) {
    if (slot) slot.textContent = 'Assignments'
    return
  }
  const words = ['Assignments', 'Projects', 'Reports', 'Presentations', 'Quizzes']
  let word = 0
  let char = 0
  let deleting = false

  const tick = () => {
    const current = words[word]
    char += deleting ? -1 : 1
    slot.textContent = current.slice(0, char)
    let delay = deleting ? 42 : 88
    if (!deleting && char === current.length) {
      delay = 1400
      deleting = true
    } else if (deleting && char === 0) {
      deleting = false
      word = (word + 1) % words.length
      delay = 280
    }
    window.setTimeout(tick, delay)
  }
  tick()
}

export function initTilt() {
  if (reduce || !finePointer) return
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height
      card.style.setProperty('--mx', `${x * 100}%`)
      card.style.setProperty('--my', `${y * 100}%`)
      card.style.transform = `rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 8}deg)`
    })
    card.addEventListener('pointerleave', () => {
      card.style.transform = ''
    })
  })
}

export function initMagnetic() {
  document.querySelectorAll('[data-magnetic]').forEach((button) => {
    button.style.position = 'relative'
    button.style.overflow = 'hidden'
    button.addEventListener('click', (event) => {
      if (reduce) return
      const rect = button.getBoundingClientRect()
      const ripple = document.createElement('span')
      ripple.className = 'ripple'
      const size = Math.max(rect.width, rect.height)
      ripple.style.width = ripple.style.height = `${size}px`
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`
      button.appendChild(ripple)
      ripple.addEventListener('animationend', () => ripple.remove())
    })
    if (reduce || !finePointer) return
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect()
      const dx = event.clientX - (rect.left + rect.width / 2)
      const dy = event.clientY - (rect.top + rect.height / 2)
      button.style.transform = `translate(${dx * 0.18}px, ${dy * 0.25}px)`
    })
    button.addEventListener('pointerleave', () => {
      button.style.transform = ''
    })
  })
}

export function initCursor() {
  if (reduce || !finePointer || window.innerWidth < 1024) return
  const dot = document.querySelector('.cursor-dot')
  const ring = document.querySelector('.cursor-ring')
  if (!dot || !ring) return
  document.documentElement.classList.add('has-cursor')
  let x = 0
  let y = 0
  let rx = 0
  let ry = 0
  window.addEventListener('pointermove', (event) => {
    x = event.clientX
    y = event.clientY
    dot.style.transform = `translate(${x - 3}px, ${y - 3}px)`
  })
  const loop = () => {
    rx += (x - rx) * 0.16
    ry += (y - ry) * 0.16
    ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`
    requestAnimationFrame(loop)
  }
  loop()
}

export function initFaq() {
  document.querySelectorAll('[data-faq]').forEach((item) => {
    const button = item.querySelector('button')
    const panel = item.querySelector('.faq-panel')
    if (!button || !panel) return
    button.addEventListener('click', () => {
      const open = item.classList.toggle('is-open')
      button.setAttribute('aria-expanded', open ? 'true' : 'false')
    })
  })
}

export function initCarousel() {
  const track = document.getElementById('testimonial-track')
  if (!track) return
  const prev = document.querySelector('[data-carousel="prev"]')
  const next = document.querySelector('[data-carousel="next"]')
  const step = () => Math.max(track.clientWidth * 0.82, 280)
  const scrollByCard = (direction) => {
    track.scrollBy({ left: step() * direction, behavior: reduce ? 'auto' : 'smooth' })
  }
  prev?.addEventListener('click', () => scrollByCard(-1))
  next?.addEventListener('click', () => scrollByCard(1))

  let dragging = false
  let startX = 0
  let startScroll = 0
  track.addEventListener('pointerdown', (event) => {
    dragging = true
    startX = event.clientX
    startScroll = track.scrollLeft
    track.setPointerCapture(event.pointerId)
  })
  track.addEventListener('pointermove', (event) => {
    if (!dragging) return
    track.scrollLeft = startScroll - (event.clientX - startX)
  })
  const end = () => { dragging = false }
  track.addEventListener('pointerup', end)
  track.addEventListener('pointercancel', end)

  track.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') scrollByCard(1)
    if (event.key === 'ArrowLeft') scrollByCard(-1)
  })

  if (reduce) return
  let timer = window.setInterval(() => {
    const max = track.scrollWidth - track.clientWidth - 8
    if (track.scrollLeft >= max) track.scrollTo({ left: 0, behavior: 'smooth' })
    else scrollByCard(1)
  }, 6500)
  const pause = () => window.clearInterval(timer)
  track.addEventListener('pointerenter', pause)
  track.addEventListener('focusin', pause)
  track.addEventListener('pointerleave', () => {
    pause()
    timer = window.setInterval(() => scrollByCard(1), 6500)
  })
}

export function initVideos() {
  const modal = document.getElementById('video-modal')
  if (!modal) return
  const dialog = modal.querySelector('[role="dialog"]')
  const player = modal.querySelector('video')
  const title = modal.querySelector('#video-title')
  const transcript = modal.querySelector('#video-transcript')
  const status = modal.querySelector('#video-status')
  let lastFocus = null

  const close = () => {
    modal.hidden = true
    document.body.classList.remove('overflow-hidden')
    player.pause()
    player.removeAttribute('src')
    player.innerHTML = ''
    lastFocus?.focus()
  }

  document.querySelectorAll('[data-video-open]').forEach((button) => {
    button.addEventListener('click', () => {
      lastFocus = button
      title.textContent = button.dataset.title || 'Video'
      const template = document.getElementById(button.dataset.template || '')
      transcript.innerHTML = template ? template.innerHTML : ''
      status.hidden = true
      player.poster = button.dataset.poster || ''
      player.innerHTML = ''
      if (button.dataset.src) {
        const source = document.createElement('source')
        source.src = button.dataset.src
        source.type = 'video/mp4'
        player.appendChild(source)
        if (button.dataset.captions) {
          const track = document.createElement('track')
          track.kind = 'captions'
          track.src = button.dataset.captions
          track.srclang = 'en'
          track.label = 'English'
          track.default = true
          player.appendChild(track)
        }
        player.load()
        player.play().catch(() => {
          status.hidden = false
        })
      } else {
        status.hidden = false
      }
      player.onerror = () => {
        status.hidden = false
      }
      modal.hidden = false
      document.body.classList.add('overflow-hidden')
      dialog?.querySelector('[data-close]')?.focus()
    })
  })

  modal.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', close))
  modal.addEventListener('click', (event) => {
    if (event.target === modal) close()
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) close()
  })
}

export function initMap() {
  document.querySelectorAll('[data-map]').forEach((button) => {
    button.addEventListener('click', () => {
      const frame = document.createElement('iframe')
      frame.title = 'Map showing 73, Mahant Colony, Khatipura, Jaipur'
      frame.loading = 'lazy'
      frame.referrerPolicy = 'no-referrer-when-downgrade'
      frame.className = 'h-72 w-full rounded-2xl border-0'
      frame.src = 'https://maps.google.com/maps?q=73%20Mahant%20Colony%2C%20Khatipura%2C%20Jaipur%2C%20Rajasthan%20302012&z=16&output=embed'
      button.replaceWith(frame)
    })
  })
}

export async function initLottie() {
  const holders = document.querySelectorAll('[data-lottie]')
  if (!holders.length) return
  const { default: lottie } = await import('lottie-web')
  holders.forEach((holder) => {
    lottie.loadAnimation({
      container: holder,
      renderer: 'svg',
      loop: !reduce,
      autoplay: !reduce,
      path: holder.dataset.lottie,
    })
  })
}

function enquiryText(form) {
  const data = new FormData(form)
  const lines = [
    'Hello Task Byte, I would like academic guidance.',
    `Name: ${data.get('name') || ''}`,
    `Email: ${data.get('email') || ''}`,
    `Country: ${data.get('country') || ''}`,
    `University: ${data.get('university') || ''}`,
    `Service: ${data.get('service') || ''}`,
    `Deadline: ${data.get('deadline') || ''}`,
    `Subject or module: ${data.get('subject') || ''}`,
    `Message: ${data.get('message') || ''}`,
  ]
  const file = form.querySelector('input[type="file"]')?.files?.[0]
  if (file) lines.push(`I will attach this file in the chat: ${file.name}`)
  return lines.join('\n')
}

export function initForms() {
  const params = new URLSearchParams(window.location.search)
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

  document.querySelectorAll('form[data-quote]').forEach((form) => {
    ;['service', 'country', 'subject'].forEach((key) => {
      const value = params.get(key)
      const field = form.elements.namedItem(key)
      if (!value || !field) return
      if (field instanceof HTMLSelectElement) {
        const match = [...field.options].find((option) => option.value === value)
        if (match) field.value = value
      } else if ('value' in field) {
        field.value = value
      }
    })

    form.addEventListener('submit', async (event) => {
      event.preventDefault()
      const note = form.querySelector('[data-form-note]')
      const button = form.querySelector('button[type="submit"]')
      const show = (html, isError) => {
        note.hidden = false
        note.className = `rounded-2xl px-4 py-3 text-sm font-semibold ${isError ? 'bg-amber/20' : 'bg-cyan/15'}`
        note.setAttribute('role', 'status')
        note.innerHTML = html
        note.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }

      const file = form.querySelector('input[type="file"]')?.files?.[0]
      if (file && file.size > 8 * 1024 * 1024) {
        show('That file is larger than 8 MB. Send a smaller rubric or share it on WhatsApp.', true)
        return
      }
      if (!form.reportValidity()) return

      const text = enquiryText(form)
      const wa = `${site.whatsapp}?text=${encodeURIComponent(text)}`
      const mail = `mailto:${site.email}?subject=${encodeURIComponent('Academic guidance quote')}&body=${encodeURIComponent(text)}`
      const name = new FormData(form).get('name') || 'there'
      const email = new FormData(form).get('email') || 'your email'
      const host = window.location.hostname
      const canPost = host.endsWith('netlify.app') || host.endsWith('taskbyte.com')

      const label = button.textContent
      button.disabled = true
      button.textContent = 'Sending...'
      show('Sending your enquiry. Please wait a few seconds...')

      // 1) Netlify Forms: keeps the text AND the attached file.
      const sendToNetlify = async () => {
        if (!canPost) return false
        try {
          const response = await fetch('/', { method: 'POST', body: new FormData(form) })
          return response.ok
        } catch (error) {
          console.error('[Task Byte] Netlify form failed:', error)
          return false
        }
      }

      // 2) Google Sheets: saves the text as a new row. The file cannot go to a sheet.
      const sendToSheet = async () => {
        if (!sheetsUrl) {
          console.warn('[Task Byte] sheetsUrl is empty in config.js')
          return false
        }
        const data = new FormData(form)
        data.delete('brief')
        const body = new URLSearchParams()
        data.forEach((value, key) => body.append(key, value))
        body.append('page', window.location.href)
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), 25000)
        try {
          // no-cors: the browser cannot read Google's reply, but the row is still saved.
          await fetch(sheetsUrl, { method: 'POST', mode: 'no-cors', body, signal: controller.signal })
          console.info('[Task Byte] Sent to Google Sheets:', sheetsUrl)
          return true
        } catch (error) {
          console.error('[Task Byte] Google Sheets request failed:', error)
          return false
        } finally {
          clearTimeout(timer)
        }
      }

      const results = await Promise.all([sendToNetlify(), sendToSheet()])
      button.disabled = false
      button.textContent = label

      if (results.some(Boolean)) {
        show(`Thank you, ${esc(name)}! Your enquiry has been received. We will reply to ${esc(email)} with a plan and quote. If you attached a file, please also send it on <a class="underline" href="${wa}" target="_blank" rel="noopener">WhatsApp</a>.`)
        form.reset()
      } else {
        show(`We could not send your enquiry from this page. <a class="underline font-semibold" href="${wa}" target="_blank" rel="noopener">Send it on WhatsApp</a> or <a class="underline font-semibold" href="${mail}">email ${site.email}</a> instead.`, true)
      }
    })
  })

  document.querySelectorAll('form[data-newsletter]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault()
      const email = new FormData(form).get('email')
      const note = form.querySelector('[data-news-note]')
      if (!note) return
      note.hidden = false
      note.textContent = `Thanks. We saved nothing on this page yet. Email ${email} to ${site.email} with the subject “Newsletter”, or connect the form on Netlify.`
    })
  })
}

export function initSentBanner() {
  if (!new URLSearchParams(window.location.search).has('sent')) return
  const banner = document.getElementById('sent-banner')
  if (banner) banner.hidden = false
}

/** Falling-bytes backdrop for the hero. Paused offscreen, skipped for reduced motion. */
export function initBytes() {
  const canvas = document.querySelector('[data-bytes]')
  if (!canvas || reduce) return
  const ctx = canvas.getContext('2d')
  const glyphs = '01TB{}<>/=+;'
  const size = 16
  let w = 0, h = 0, drops = [], visible = true, last = 0
  const fit = () => {
    w = canvas.width = canvas.offsetWidth
    h = canvas.height = canvas.offsetHeight
    drops = Array.from({ length: Math.ceil(w / size) }, () => Math.random() * (h / size))
  }
  fit()
  window.addEventListener('resize', fit)
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting }).observe(canvas)
  const draw = (t) => {
    requestAnimationFrame(draw)
    if (!visible || t - last < 70) return
    last = t
    ctx.fillStyle = 'rgba(5, 9, 7, 0.13)'
    ctx.fillRect(0, 0, w, h)
    ctx.font = `${size}px ui-monospace, monospace`
    drops.forEach((y, i) => {
      ctx.fillStyle = Math.random() < 0.012 ? '#ff3347' : '#1fd16b'
      ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], i * size, y * size)
      drops[i] = y * size > h && Math.random() > 0.96 ? 0 : y + 1
    })
  }
  requestAnimationFrame(draw)
}
