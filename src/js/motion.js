import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const reduce = document.documentElement.classList.contains('reduce-motion')

/** Scroll-driven motion. Content stays visible if this file never runs. */
export function initMotion() {
  if (reduce) {
    document.querySelectorAll('[data-counter]').forEach((el) => {
      el.textContent = `${Number(el.dataset.counter).toLocaleString('en-US')}${el.dataset.suffix || ''}`
    })
    const fill = document.querySelector('.timeline-fill')
    if (fill) fill.style.transform = 'scaleY(1)'
    return
  }

  gsap.utils.toArray('[data-reveal]').forEach((section) => {
    const items = section.querySelectorAll('[data-reveal-item]')
    const targets = items.length ? items : [section]
    gsap.from(targets, {
      scrollTrigger: { trigger: section, start: 'top 84%' },
      y: 28,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'transform',
    })
  })

  document.querySelectorAll('[data-hero-word]').forEach((word, index) => {
    gsap.from(word, {
      y: 18,
      opacity: 0,
      duration: 0.55,
      delay: 0.08 * index,
      ease: 'power2.out',
      clearProps: 'transform',
    })
  })

  document.querySelectorAll('[data-counter]').forEach((el) => {
    const target = Number(el.dataset.counter)
    const suffix = el.dataset.suffix || ''
    const state = { n: 0 }
    gsap.to(state, {
      n: target,
      duration: 1.35,
      ease: 'power1.out',
      scrollTrigger: { trigger: el, start: 'top 88%' },
      onUpdate: () => {
        el.textContent = `${Math.round(state.n).toLocaleString('en-US')}${suffix}`
      },
    })
  })

  const fill = document.querySelector('.timeline-fill')
  const timeline = document.querySelector('[data-timeline]')
  if (fill && timeline) {
    gsap.to(fill, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: timeline,
        start: 'top 70%',
        end: 'bottom 70%',
        scrub: 0.6,
      },
    })
    gsap.utils.toArray('.timeline-step').forEach((step) => {
      gsap.from(step, {
        scrollTrigger: { trigger: step, start: 'top 80%' },
        x: 24,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'transform',
      })
    })
  }
}

export function initProgress() {
  const bar = document.getElementById('scroll-progress')
  if (!bar) return
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    const value = max > 0 ? window.scrollY / max : 0
    bar.style.transform = `scaleX(${value})`
  }
  update()
  window.addEventListener('scroll', update, { passive: true })
}
