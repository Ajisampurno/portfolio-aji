<template>
  <section id="process" class="section-padding relative overflow-hidden" style="background: #09090B;">
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="orb orb-accent animate-float-slow" style="width: 400px; height: 400px; bottom: -100px; right: -100px; opacity: 0.15;"></div>
    </div>

    <div class="section-container relative z-10">
      <!-- Header -->
      <div class="mb-16 reveal">
        <div class="section-label">My Process</div>
        <h2 class="section-title mb-4">
          How I Build <span class="gradient-text">Software</span>
        </h2>
        <p class="section-subtitle">
          A disciplined, iterative approach to software delivery that balances quality, speed, and maintainability.
        </p>
      </div>

      <!-- Steps grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="(step, index) in processSteps"
          :key="step.step"
          class="relative reveal"
          :data-delay="index * 100"
        >
          <!-- Connector line (desktop) -->
          <div
            v-if="index < processSteps.length - 1 && (index + 1) % 4 !== 0"
            class="hidden lg:block absolute top-8 left-[60%] right-0 h-px z-0"
            style="background: linear-gradient(90deg, rgba(59,130,246,0.4), transparent);"
          ></div>

          <!-- Step card -->
          <div class="glass glass-hover rounded-2xl p-6 relative z-10 h-full">
            <!-- Step number -->
            <div class="flex items-center gap-3 mb-4">
              <div
                class="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold relative"
                style="background: rgba(59,130,246,0.12); border: 1px solid rgba(59,130,246,0.2); color: #93C5FD;"
              >
                {{ step.step }}
                <!-- Glow dot -->
                <div class="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-bg" :style="{ background: stepColors[index] }"></div>
              </div>
            </div>

            <!-- Emoji -->
            <div class="text-3xl mb-3">{{ step.icon }}</div>

            <!-- Title -->
            <h3 class="text-sm font-bold text-white mb-2">{{ step.title }}</h3>

            <!-- Description -->
            <p class="text-xs text-muted leading-relaxed">{{ step.description }}</p>

            <!-- Arrow (mobile/tablet) -->
            <div
              v-if="index < processSteps.length - 1"
              class="lg:hidden mt-4 flex justify-center"
            >
              <svg class="w-4 h-4 text-muted/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { processSteps } from '@/data/skills'

const stepColors = [
  '#3B82F6', '#6366F1', '#06B6D4', '#34D399',
  '#FB923C', '#F472B6', '#A78BFA', '#60A5FA',
]
</script>
