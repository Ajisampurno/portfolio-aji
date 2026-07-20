<template>
  <section id="tech-stack" class="section-padding relative overflow-hidden" style="background: #09090B;">
    <div class="section-container relative z-10">
      <!-- Header -->
      <div class="mb-16 text-center reveal">
        <div class="section-label mx-auto">Tech Stack</div>
        <h2 class="section-title mb-4">
          Tools of the <span class="gradient-text">Trade</span>
        </h2>
        <p class="section-subtitle mx-auto text-center">
          The technologies and tools I use to architect, build, and ship production software.
        </p>
      </div>
    </div>

    <!-- Marquee Row 1 (left to right) -->
    <div class="marquee-wrapper mb-6 reveal">
      <div class="marquee-track animate-marquee">
        <MarqueeTech
          v-for="tech in [...techStack, ...techStack]"
          :key="tech.name + '-1-' + Math.random()"
          :name="tech.name"
          :color="tech.color"
          :emoji="tech.icon"
        />
      </div>
    </div>

    <!-- Marquee Row 2 (right to left) -->
    <div class="marquee-wrapper reveal" data-delay="100">
      <div class="marquee-track animate-marquee-reverse">
        <MarqueeTech
          v-for="tech in [...[...techStack].reverse(), ...[...techStack].reverse()]"
          :key="tech.name + '-2-' + Math.random()"
          :name="tech.name"
          :color="tech.color"
          :emoji="tech.icon"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { defineComponent, h } from 'vue'
import { techStack } from '@/data/skills'

// Inline marquee item component
const MarqueeTech = defineComponent({
  props: { name: String, color: String, emoji: String },
  setup(props) {
    return () => h('div', {
      class: 'flex items-center gap-3 px-5 py-3 rounded-xl flex-shrink-0 transition-all duration-200 hover:scale-105 cursor-default',
      style: {
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
      },
    }, [
      h('span', { style: { fontSize: '20px' } }, props.emoji),
      h('span', {
        style: { color: props.color, fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap' },
      }, props.name),
    ])
  },
})
</script>
