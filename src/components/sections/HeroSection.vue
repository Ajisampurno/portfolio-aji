<template>
  <section
    id="home"
    class="relative min-h-screen flex items-center overflow-hidden"
    style="background: #09090B;"
  >
    <!-- ── Animated Background Orbs ── -->
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <!-- Primary orb -->
      <div
        class="orb orb-primary animate-float-slow"
        style="width: 700px; height: 700px; top: -200px; left: -100px; opacity: 0.6;"
      ></div>
      <!-- Secondary orb -->
      <div
        class="orb orb-secondary animate-float"
        style="width: 500px; height: 500px; bottom: -100px; right: -100px; opacity: 0.5;"
      ></div>
      <!-- Accent orb -->
      <div
        class="orb orb-accent animate-float-reverse"
        style="width: 300px; height: 300px; top: 40%; left: 50%; opacity: 0.3;"
      ></div>

      <!-- Grid pattern -->
      <div class="absolute inset-0" style="background-image: radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 48px 48px;"></div>

      <!-- Gradient fade at bottom -->
      <div class="absolute bottom-0 left-0 right-0 h-40" style="background: linear-gradient(to top, #09090B, transparent);"></div>
    </div>

    <div class="section-container relative z-10 w-full pt-28 pb-20">
      <div class="grid lg:grid-cols-2 gap-16 items-center">

        <!-- ── Left: Text Content ── -->
        <div class="hero-content">
          <!-- Status badge -->
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8 text-xs font-medium" style="background: rgba(59,130,246,0.1); border: 1px solid rgba(59,130,246,0.25); color: #93C5FD;">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Available for new opportunities
          </div>

          <!-- Main heading -->
          <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6">
            <span class="text-white">Aji</span>
            <br />
            <span class="gradient-text">Sampurno</span>
          </h1>

          <!-- Subtitle -->
          <div class="flex items-center gap-3 mb-6">
            <div class="w-8 h-px bg-primary/60"></div>
            <p class="text-primary text-sm font-semibold tracking-widest uppercase">Full Stack Developer</p>
          </div>

          <!-- Description -->
          <p class="text-muted text-lg leading-relaxed max-w-lg mb-10">
            I build <span class="text-white font-medium">scalable enterprise web applications</span> with a strong focus on
            performance, clean architecture, maintainability, and exceptional user experience.
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-wrap gap-3 mb-12">
            <a
              href="#projects"
              @click.prevent="scrollTo('#projects')"
              class="btn-primary magnetic-btn"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
              View Projects
            </a>
            <a
              href="/cv_ats.pdf"
              download="cv_ats.pdf"
              class="btn-secondary"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
              </svg>
              Download Resume
            </a>
            <a
              href="#contact"
              @click.prevent="scrollTo('#contact')"
              class="btn-secondary"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              Contact Me
            </a>
          </div>

          <!-- Stats strip -->
          <div class="flex flex-wrap gap-8">
            <div v-for="stat in stats" :key="stat.label" class="flex flex-col">
              <span class="text-2xl font-bold text-white">
                <AnimatedCounter :target="stat.value" :suffix="stat.suffix" />
              </span>
              <span class="text-xs text-muted mt-0.5">{{ stat.label }}</span>
            </div>
          </div>
        </div>

        <!-- ── Right: Profile Card ── -->
        <div class="flex justify-center lg:justify-end relative">
          <!-- Floating card container -->
          <div class="relative w-80 sm:w-96 animate-float">
            <!-- Main profile card -->
            <div class="glass gradient-border p-6 relative overflow-hidden">
              <!-- Card glow -->
              <div class="absolute -top-20 -right-20 w-60 h-60 rounded-full pointer-events-none" style="background: radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%);"></div>

              <!-- Profile image placeholder -->
              <div class="relative mx-auto mb-6 w-32 h-32 sm:w-40 sm:h-40">
                <div
                  class="w-full h-full rounded-2xl overflow-hidden border-2"
                  style="border-color: rgba(59,130,246,0.3);"
                >
                  <img
                    src="/profile.png"
                    alt="Aji Sampurno — Full Stack Developer"
                    class="w-full h-full object-cover"
                    @error="showFallback = true"
                    v-if="!showFallback"
                  />
                  <!-- Fallback avatar -->
                  <div
                    v-if="showFallback"
                    class="w-full h-full flex items-center justify-center text-5xl font-bold"
                    style="background: linear-gradient(135deg, #1e3a5f, #2d1b69); color: #93C5FD;"
                  >A</div>
                </div>
                <!-- Online indicator -->
                <div class="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-bg"></div>
              </div>

              <!-- Name & role -->
              <div class="text-center mb-6">
                <h2 class="text-xl font-bold text-white mb-1">Aji Sampurno</h2>
                <p class="text-sm text-muted">Full Stack Developer</p>
                <p class="text-xs text-muted/60 mt-1">🇮🇩 Indonesia</p>
              </div>

              <!-- Divider -->
              <div class="divider mb-6"></div>

              <!-- Tech Stack Tags -->
              <div>
                <p class="text-xs text-muted mb-3 font-medium uppercase tracking-widest">Tech Stack</p>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="tech in heroTechStack"
                    :key="tech"
                    class="tech-badge text-xs"
                  >{{ tech }}</span>
                </div>
              </div>
            </div>

            <!-- Floating mini cards -->
            <div
              class="absolute -top-6 -right-8 glass px-3 py-2 text-xs font-medium text-white/80 flex items-center gap-2 animate-float-slow"
              style="animation-delay: -2s;"
            >
              <span class="text-green-400">▲</span> Enterprise Developer
            </div>

            <div
              class="absolute -bottom-4 -left-8 glass px-3 py-2 text-xs font-medium text-white/80 flex items-center gap-2 animate-float-reverse"
            >
              <span class="text-primary">⚡</span> Performance Focused
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
      <span class="text-xs text-muted">Scroll to explore</span>
      <div class="w-px h-8 bg-gradient-to-b from-muted to-transparent animate-bounce"></div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useLenis } from '@/composables/useLenis'
import AnimatedCounter from '@/components/ui/AnimatedCounter.vue'

const { scrollTo } = useLenis()
const showFallback = ref(false)

const stats = [
  { label: 'Years Experience', value: 3, suffix: '+' },
  { label: 'Companies', value: 3, suffix: '' },
  { label: 'Projects', value: 12, suffix: '+' },
]

const heroTechStack = [
  'Laravel', 'Vue.js', 'Nuxt.js', 'PHP',
  'PostgreSQL', 'Docker', 'Git', 'AWS',
  'REST API',
]
</script>
