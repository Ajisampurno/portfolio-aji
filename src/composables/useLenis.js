import { onMounted, onUnmounted } from 'vue'

let lenisInstance = null

export function useLenis() {
  const init = async () => {
    const { default: Lenis } = await import('lenis')
    lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    function raf(time) {
      lenisInstance.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
  }

  const destroy = () => {
    if (lenisInstance) {
      lenisInstance.destroy()
      lenisInstance = null
    }
  }

  const scrollTo = (target, options = {}) => {
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { duration: 1.2, ...options })
    } else {
      const el = typeof target === 'string' ? document.querySelector(target) : target
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return { init, destroy, scrollTo, getInstance: () => lenisInstance }
}
