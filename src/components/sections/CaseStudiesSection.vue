<template>
  <section id="case-studies" class="section-padding relative overflow-hidden" style="background: #09090B;">
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="orb orb-secondary animate-float" style="width: 400px; height: 400px; top: 50%; left: -100px; opacity: 0.2;"></div>
    </div>

    <div class="section-container relative z-10">
      <!-- Header -->
      <div class="mb-16 reveal">
        <div class="section-label">Case Studies</div>
        <h2 class="section-title mb-4">
          How I <span class="gradient-text">Solve</span><br />
          Complex Problems
        </h2>
        <p class="section-subtitle">
          Behind every feature is a deliberate architectural decision. Here's how I think through engineering challenges.
        </p>
      </div>

      <!-- Case Study selector tabs -->
      <div class="flex flex-wrap gap-3 mb-10 reveal">
        <button
          v-for="cs in caseStudies"
          :key="cs.id"
          @click="activeCase = cs.id"
          class="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300"
          :style="activeCase === cs.id
            ? { background: cs.color + '20', borderColor: cs.color + '60', color: cs.color, border: `1px solid ${cs.color}60` }
            : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#A1A1AA' }"
        >
          {{ cs.title }}
        </button>
      </div>

      <!-- Active Case Study -->
      <div
        v-for="cs in caseStudies"
        :key="cs.id"
        v-show="activeCase === cs.id"
        class="reveal"
      >
        <!-- Case study header -->
        <div class="glass rounded-2xl p-8 mb-6">
          <div class="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" :style="{ background: cs.color + '15' }">
              {{ cs.id === 1 ? '🌿' : cs.id === 2 ? '📊' : '📦' }}
            </div>
            <div>
              <h3 class="text-xl font-bold text-white">{{ cs.title }}</h3>
              <p class="text-sm font-medium" :style="{ color: cs.color }">{{ cs.subtitle }}</p>
            </div>
          </div>

          <!-- Case study sections in grid -->
          <div class="grid md:grid-cols-2 gap-6">
            <!-- Challenge -->
            <div class="p-5 rounded-xl" style="background: rgba(239,68,68,0.05); border: 1px solid rgba(239,68,68,0.1);">
              <div class="flex items-center gap-2 mb-3">
                <span class="text-red-400 text-sm font-bold">⚠ Challenge</span>
              </div>
              <p class="text-sm text-muted leading-relaxed">{{ cs.challenge }}</p>
            </div>

            <!-- Analysis -->
            <div class="p-5 rounded-xl" style="background: rgba(251,146,60,0.05); border: 1px solid rgba(251,146,60,0.1);">
              <div class="flex items-center gap-2 mb-3">
                <span class="text-orange-400 text-sm font-bold">🔍 Analysis</span>
              </div>
              <p class="text-sm text-muted leading-relaxed">{{ cs.analysis }}</p>
            </div>

            <!-- Solution -->
            <div class="p-5 rounded-xl" style="background: rgba(59,130,246,0.05); border: 1px solid rgba(59,130,246,0.1);">
              <div class="flex items-center gap-2 mb-3">
                <span class="text-primary text-sm font-bold">💡 Solution</span>
              </div>
              <p class="text-sm text-muted leading-relaxed">{{ cs.solution }}</p>
            </div>

            <!-- Architecture -->
            <div class="p-5 rounded-xl" style="background: rgba(99,102,241,0.05); border: 1px solid rgba(99,102,241,0.1);">
              <div class="flex items-center gap-2 mb-3">
                <span class="text-secondary text-sm font-bold">🏗️ Architecture</span>
              </div>
              <p class="text-sm text-muted leading-relaxed">{{ cs.architecture }}</p>
            </div>

            <!-- Database -->
            <div class="p-5 rounded-xl" style="background: rgba(52,211,153,0.05); border: 1px solid rgba(52,211,153,0.1);">
              <div class="flex items-center gap-2 mb-3">
                <span class="text-emerald-400 text-sm font-bold">🗄️ Database</span>
              </div>
              <p class="text-sm text-muted leading-relaxed">{{ cs.database }}</p>
            </div>

            <!-- API -->
            <div class="p-5 rounded-xl" style="background: rgba(6,182,212,0.05); border: 1px solid rgba(6,182,212,0.1);">
              <div class="flex items-center gap-2 mb-3">
                <span class="text-accent text-sm font-bold">🔗 API Design</span>
              </div>
              <p class="text-sm text-muted leading-relaxed">{{ cs.api }}</p>
            </div>
          </div>
        </div>

        <!-- Result + Lessons -->
        <div class="grid md:grid-cols-2 gap-6">
          <!-- Result -->
          <div class="glass rounded-2xl p-6">
            <h4 class="text-base font-bold text-white mb-4 flex items-center gap-2">
              <span>✅</span> Outcome & Results
            </h4>
            <p class="text-sm text-muted leading-relaxed">{{ cs.result }}</p>
          </div>

          <!-- Lessons learned -->
          <div class="glass rounded-2xl p-6">
            <h4 class="text-base font-bold text-white mb-4 flex items-center gap-2">
              <span>📚</span> Lessons Learned
            </h4>
            <ul class="space-y-2">
              <li
                v-for="lesson in cs.lessons"
                :key="lesson"
                class="flex items-start gap-2 text-sm text-muted"
              >
                <span class="mt-0.5 text-primary flex-shrink-0">→</span>
                {{ lesson }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { caseStudies } from '@/data/projects'

const activeCase = ref(1)
</script>
