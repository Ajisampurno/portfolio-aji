import { onMounted, onUnmounted } from 'vue'

export function useScrollReveal() {
  let observer = null

  onMounted(() => {
    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Stagger children if they have data-delay
            const delay = entry.target.dataset.delay || 0
            setTimeout(() => {
              entry.target.classList.add('is-visible')
            }, delay)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px',
      }
    )

    elements.forEach((el) => observer.observe(el))
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })

  // Call this after dynamic content loads to re-observe new elements
  const refresh = () => {
    if (!observer) return
    const elements = document.querySelectorAll('.reveal:not(.is-visible), .reveal-left:not(.is-visible), .reveal-right:not(.is-visible)')
    elements.forEach((el) => observer.observe(el))
  }

  return { refresh }
}
