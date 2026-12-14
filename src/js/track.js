// Privacy-friendly page view tracking: no cookies, no personal data.
export function trackPageView() {
  try {
    if (navigator.webdriver || location.pathname.startsWith('/dashboard')) return
    if (/^(localhost|127\.|\[::1\])/.test(location.hostname)) return
    const body = JSON.stringify({ path: location.pathname, referrer: document.referrer || '' })
    const blob = new Blob([body], { type: 'text/plain' })
    if (!(navigator.sendBeacon && navigator.sendBeacon('/api/track', blob))) {
      fetch('/api/track', { method: 'POST', body, keepalive: true }).catch(() => {})
    }
  } catch (error) {}
}
