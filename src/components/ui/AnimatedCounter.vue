<template>
  <span class="tabular-nums font-bold" ref="el">{{ displayValue }}{{ suffix }}</span>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  target: { type: Number, required: true },
  suffix: { type: String, default: '' },
  duration: { type: Number, default: 2000 },
  delay: { type: Number, default: 0 },
})

const el = ref(null)
const displayValue = ref(0)

const easeOut = (t) => 1 - Math.pow(1 - t, 3)

const animate = () => {
  const start = performance.now()
  const tick = (now) => {
    const elapsed = now - start
    const progress = Math.min(elapsed / props.duration, 1)
    displayValue.value = Math.round(easeOut(progress) * props.target)
    if (progress < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(animate, props.delay)
          observer.disconnect()
        }
      })
    },
    { threshold: 0.5 }
  )
  if (el.value) observer.observe(el.value)
})
</script>
