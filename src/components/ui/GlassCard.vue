<template>
  <div
    class="glass glass-hover relative overflow-hidden"
    :class="[sizeClass, customClass]"
  >
    <!-- Glow on hover -->
    <div
      class="absolute inset-0 opacity-0 hover-glow transition-opacity duration-500 pointer-events-none rounded-2xl"
      :style="{ background: `radial-gradient(circle at 50% 50%, ${glowColor}15, transparent 70%)` }"
    ></div>
    <slot />
  </div>
</template>

<script setup>
const props = defineProps({
  size: { type: String, default: 'default' },
  glowColor: { type: String, default: '#3B82F6' },
  customClass: { type: String, default: '' },
})

const sizeClass = {
  sm: 'p-4',
  default: 'p-6',
  lg: 'p-8',
  xl: 'p-10',
}[props.size] || 'p-6'
</script>

<style scoped>
.glass-hover:hover .hover-glow {
  opacity: 1;
}
</style>
