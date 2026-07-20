<template>
  <span class="tech-badge" :style="badgeStyle">
    {{ label }}
  </span>
</template>

<script setup>
const props = defineProps({
  label: { type: String, required: true },
  variant: { type: String, default: 'default' }, // default | accent | secondary | muted
})

const variantStyles = {
  default: {
    background: 'rgba(59, 130, 246, 0.1)',
    borderColor: 'rgba(59, 130, 246, 0.25)',
    color: '#93C5FD',
  },
  accent: {
    background: 'rgba(6, 182, 212, 0.1)',
    borderColor: 'rgba(6, 182, 212, 0.25)',
    color: '#67E8F9',
  },
  secondary: {
    background: 'rgba(99, 102, 241, 0.1)',
    borderColor: 'rgba(99, 102, 241, 0.25)',
    color: '#A5B4FC',
  },
  muted: {
    background: 'rgba(161, 161, 170, 0.1)',
    borderColor: 'rgba(161, 161, 170, 0.15)',
    color: '#A1A1AA',
  },
}

const badgeStyle = variantStyles[props.variant] || variantStyles.default
</script>
