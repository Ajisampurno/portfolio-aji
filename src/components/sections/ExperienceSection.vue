<template>
  <section id="experience" class="section-padding relative overflow-hidden" style="background: #09090B;">
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="orb orb-primary animate-float" style="width: 400px; height: 400px; bottom: 0; left: -100px; opacity: 0.2;"></div>
    </div>

    <div class="section-container relative z-10">
      <!-- Header -->
      <div class="mb-16 reveal">
        <div class="section-label">Work Experience</div>
        <h2 class="section-title mb-4">
          Building <span class="gradient-text">Enterprise</span><br />
          Systems That Scale
        </h2>
        <p class="section-subtitle">
          A track record of delivering robust, production-grade applications across government and private sector.
        </p>
      </div>

      <!-- Timeline -->
      <div class="relative">
        <!-- Vertical timeline line -->
        <div class="absolute left-8 md:left-10 top-0 bottom-0 w-px" style="background: linear-gradient(to bottom, transparent, rgba(59,130,246,0.4) 10%, rgba(59,130,246,0.4) 90%, transparent);"></div>

        <div class="space-y-8">
          <div
            v-for="(job, index) in experience"
            :key="job.id"
            class="relative pl-20 md:pl-24 reveal"
            :data-delay="index * 150"
          >
            <!-- Timeline dot -->
            <div
              class="absolute left-5 md:left-7 top-8 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300"
              :style="{
                borderColor: job.color,
                background: job.current ? job.color : '#09090B',
                boxShadow: job.current ? `0 0 20px ${job.color}60` : 'none',
              }"
            >
              <div v-if="job.current" class="w-2 h-2 rounded-full bg-white animate-pulse"></div>
              <div v-else class="w-2 h-2 rounded-full" :style="{ background: job.color }"></div>
            </div>

            <!-- Job Card -->
            <div class="glass glass-hover rounded-2xl p-6 md:p-8 transition-all duration-300">
              <!-- Card top: company + period -->
              <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <!-- Current badge -->
                  <span
                    v-if="job.current"
                    class="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mb-3"
                    style="background: rgba(52, 211, 153, 0.12); color: #34D399; border: 1px solid rgba(52,211,153,0.2);"
                  >
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Current Position
                  </span>

                  <h3 class="text-lg font-bold text-white">{{ job.role }}</h3>
                  <p class="text-sm font-semibold mt-1" :style="{ color: job.color }">{{ job.companyFull }}</p>
                  <p class="text-xs text-muted mt-1">{{ job.period }}</p>
                </div>

                <!-- Period badge -->
                <div class="flex-shrink-0">
                  <span class="glass px-4 py-2 rounded-xl text-xs font-medium text-muted">
                    📅 {{ job.period }}
                  </span>
                </div>
              </div>

              <!-- Description -->
              <p class="text-muted text-sm leading-relaxed mb-6">{{ job.description }}</p>

              <!-- Highlights -->
              <div class="mb-6">
                <p class="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">Key Contributions</p>
                <ul class="space-y-2">
                  <li
                    v-for="highlight in job.highlights"
                    :key="highlight"
                    class="flex items-start gap-2.5 text-sm text-muted"
                  >
                    <span class="mt-1 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px]" :style="{ background: job.color + '20', color: job.color }">✓</span>
                    {{ highlight }}
                  </li>
                </ul>
              </div>

              <!-- Tech badges -->
              <div>
                <p class="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">Tech Stack</p>
                <div class="flex flex-wrap gap-2">
                  <TechBadge
                    v-for="tech in job.tech"
                    :key="tech"
                    :label="tech"
                    :variant="tech === 'Laravel' || tech === 'Vue.js' || tech === 'Nuxt.js' ? 'default' : tech === 'AWS S3' || tech === 'Docker' ? 'accent' : 'secondary'"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import TechBadge from '@/components/ui/TechBadge.vue'
import { experience } from '@/data/experience'
</script>
