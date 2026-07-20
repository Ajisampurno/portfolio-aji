import { ref, onMounted, onUnmounted } from 'vue'

export function useMouseGlow() {
  const mouseX = ref(0)
  const mouseY = ref(0)
  const glowVisible = ref(false)

  const handleMouseMove = (e) => {
    mouseX.value = e.clientX
    mouseY.value = e.clientY
    if (!glowVisible.value) glowVisible.value = true
  }

  const handleMouseLeave = () => {
    glowVisible.value = false
  }

  onMounted(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
  })

  onUnmounted(() => {
    window.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseleave', handleMouseLeave)
  })

  return { mouseX, mouseY, glowVisible }
}
