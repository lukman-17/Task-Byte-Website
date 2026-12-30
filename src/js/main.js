import { initMotion, initProgress } from './motion.js'
import { trackPageView } from './track.js'
import {
  initBytes,
  initCarousel,
  initCursor,
  initFaq,
  initForms,
  initHeader,
  initLottie,
  initMagnetic,
  initMap,
  initPreloader,
  initSentBanner,
  initTheme,
  initTilt,
  initTyping,
  initVideos,
} from './ui.js'

initPreloader()
initTheme()
initHeader()
initProgress()
initTyping()
initBytes()
initMotion()
initTilt()
initMagnetic()
initCursor()
initFaq()
initCarousel()
initVideos()
initMap()
initLottie()
initForms()
initSentBanner()
trackPageView()
