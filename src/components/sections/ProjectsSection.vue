<template>
  <section id="projects" class="section-padding relative overflow-hidden" style="background: #09090B;">
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="orb orb-accent animate-float-slow" style="width: 600px; height: 600px; top: 0; right: -200px; opacity: 0.2;"></div>
    </div>

    <div class="section-container relative z-10">
      <!-- Header -->
      <div class="mb-16 reveal">
        <div class="section-label">Featured Projects</div>
        <h2 class="section-title mb-4">
          Real-World <span class="gradient-text">Impact</span><br />
          at Enterprise Scale
        </h2>
        <p class="section-subtitle">
          Production applications handling real users, real data, and real business requirements.
        </p>
      </div>

      <!-- Bento Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">

        <!-- Featured Large Card (AMDALNET) -->
        <div class="lg:col-span-2 reveal" data-delay="0">
          <div
            class="project-card glass rounded-2xl overflow-hidden h-full cursor-pointer"
            @mouseenter="hoveredProject = 1"
            @mouseleave="hoveredProject = null"
          >
            <!-- Card visual header -->
            <div class="relative h-56 overflow-hidden" style="background: linear-gradient(135deg, #0a1628, #0d1a3a);">
              <!-- Animated grid -->
              <div class="absolute inset-0" style="background-image: radial-gradient(circle, rgba(59,130,246,0.15) 1px, transparent 1px); background-size: 30px 30px;"></div>
              <!-- Glow -->
              <div class="absolute inset-0" style="background: radial-gradient(ellipse at 30% 50%, rgba(59,130,246,0.25) 0%, transparent 60%);"></div>
              <!-- Project mockup -->
              <div class="absolute inset-6 rounded-xl overflow-hidden border flex flex-col" style="border-color: rgba(59,130,246,0.2); background: rgba(9,9,11,0.85);">
                <!-- Browser bar -->
                <div class="flex items-center gap-2 px-3 py-1.5 border-b" style="border-color: rgba(255,255,255,0.05); background: rgba(255,255,255,0.03);">
                  <div class="flex gap-1.5">
                    <div class="w-2 h-2 rounded-full bg-red-500/60"></div>
                    <div class="w-2 h-2 rounded-full bg-yellow-500/60"></div>
                    <div class="w-2 h-2 rounded-full bg-green-500/60"></div>
                  </div>
                  <div class="flex-1 h-4 rounded bg-white/5 flex items-center px-2 text-[8px] text-white/30 font-mono select-none overflow-hidden">
                    amdalnet.menlhk.go.id
                  </div>
                </div>
                <!-- Content mockup image -->
                <div class="flex-1 overflow-hidden relative">
                  <img src="/amdalnet.png" alt="AMDALNET Mockup" class="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out" />
                </div>
              </div>
              <!-- Featured badge -->
              <div class="absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-semibold" style="background: rgba(59,130,246,0.2); border: 1px solid rgba(59,130,246,0.3); color: #93C5FD;">
                ★ Featured
              </div>
            </div>

            <!-- Card content -->
            <div class="p-6">
              <div class="flex items-start justify-between mb-4">
                <div>
                  <div class="flex items-center gap-2 mb-2">
                    <span class="text-xs font-semibold px-2 py-0.5 rounded-full" style="background: rgba(52,211,153,0.1); color: #34D399; border: 1px solid rgba(52,211,153,0.2);">In Production</span>
                  </div>
                  <h3 class="text-xl font-bold text-white">AMDALNET</h3>
                  <p class="text-sm text-muted mt-1">Enterprise Environmental Licensing Platform</p>
                </div>
                <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background: rgba(59,130,246,0.1); border: 1px solid rgba(59,130,246,0.2);">
                  <span class="text-lg">🌿</span>
                </div>
              </div>

              <p class="text-sm text-muted leading-relaxed mb-5">
                A national environmental licensing platform developed with the Ministry of Environment Republic of Indonesia to digitalize environmental approval processes integrated with OSS-RBA.
              </p>

              <div class="flex flex-wrap gap-2 mb-5">
                <TechBadge v-for="tech in projects[0].tech" :key="tech" :label="tech" variant="default" />
              </div>

              <div class="flex items-center justify-between">
                <div class="flex flex-wrap gap-1.5">
                  <span v-for="h in projects[0].highlights" :key="h" class="text-xs text-muted/70 px-2 py-0.5 rounded-md" style="background: rgba(255,255,255,0.04);">{{ h }}</span>
                </div>
                <div class="flex items-center gap-2 text-muted hover:text-white transition-colors cursor-default">
                  <span class="text-xs font-medium">Full Stack</span>
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right column: 2 smaller cards -->
        <div class="flex flex-col gap-5">
          <!-- ERP Card -->
          <div class="reveal" data-delay="150">
            <div class="project-card glass rounded-2xl overflow-hidden h-full cursor-pointer">
              <div class="relative h-32 overflow-hidden" style="background: linear-gradient(135deg, #0f0a28, #1a0d3a);">
                <div class="absolute inset-0" style="background: radial-gradient(ellipse at 70% 50%, rgba(99,102,241,0.3) 0%, transparent 60%);"></div>
                <div class="absolute inset-4 rounded-xl overflow-hidden border flex flex-col" style="border-color: rgba(99,102,241,0.2); background: rgba(9,9,11,0.85);">
                  <!-- Browser bar -->
                  <div class="flex items-center gap-1 px-2.5 py-1 border-b" style="border-color: rgba(255,255,255,0.05); background: rgba(255,255,255,0.03);">
                    <div class="flex gap-1">
                      <div class="w-1.5 h-1.5 rounded-full bg-red-500/60"></div>
                      <div class="w-1.5 h-1.5 rounded-full bg-yellow-500/60"></div>
                      <div class="w-1.5 h-1.5 rounded-full bg-green-500/60"></div>
                    </div>
                    <div class="flex-1 h-3 rounded bg-white/5 flex items-center px-2 text-[6px] text-white/30 font-mono select-none overflow-hidden">
                      ssap.satyalaksana.co.id
                    </div>
                  </div>
                  <!-- Content mockup image -->
                  <div class="flex-1 overflow-hidden relative">
                    <img src="/ssap.png" alt="SSAP ERP Mockup" class="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out" />
                  </div>
                </div>
              </div>
              <div class="p-5">
                <span class="text-xs font-semibold px-2 py-0.5 rounded-full mb-2 inline-block" style="background: rgba(99,102,241,0.1); color: #A5B4FC; border: 1px solid rgba(99,102,241,0.2);">Delivered</span>
                <h3 class="text-base font-bold text-white mb-1">Internal ERP — SSAP</h3>
                <p class="text-xs text-muted mb-4 leading-relaxed">Enterprise ERP with Finance, Inventory, Dashboard, and Master Data modules.</p>
                <div class="flex flex-wrap gap-1.5">
                  <TechBadge v-for="tech in projects[1].tech.slice(0, 3)" :key="tech" :label="tech" variant="secondary" />
                </div>
              </div>
            </div>
          </div>

          <!-- SOLOG Card -->
          <div class="reveal" data-delay="300">
            <div class="project-card glass rounded-2xl overflow-hidden h-full cursor-pointer">
              <div class="relative h-32 overflow-hidden" style="background: linear-gradient(135deg, #061820, #0a2030);">
                <div class="absolute inset-0" style="background: radial-gradient(ellipse at 30% 70%, rgba(6,182,212,0.25) 0%, transparent 60%);"></div>
                <div class="absolute inset-4 rounded-xl overflow-hidden border flex flex-col" style="border-color: rgba(6,182,212,0.2); background: rgba(9,9,11,0.85);">
                  <!-- Browser bar -->
                  <div class="flex items-center gap-1 px-2.5 py-1 border-b" style="border-color: rgba(255,255,255,0.05); background: rgba(255,255,255,0.03);">
                    <div class="flex gap-1">
                      <div class="w-1.5 h-1.5 rounded-full bg-red-500/60"></div>
                      <div class="w-1.5 h-1.5 rounded-full bg-yellow-500/60"></div>
                      <div class="w-1.5 h-1.5 rounded-full bg-green-500/60"></div>
                    </div>
                    <div class="flex-1 h-3 rounded bg-white/5 flex items-center px-2 text-[6px] text-white/30 font-mono select-none overflow-hidden">
                      solog.wms.internal
                    </div>
                  </div>
                  <!-- Content mockup image -->
                  <div class="flex-1 overflow-hidden relative">
                    <img src="/solog.png" alt="SOLOG Mockup" class="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out" />
                  </div>
                </div>
              </div>
              <div class="p-5">
                <span class="text-xs font-semibold px-2 py-0.5 rounded-full mb-2 inline-block" style="background: rgba(6,182,212,0.1); color: #67E8F9; border: 1px solid rgba(6,182,212,0.2);">Delivered</span>
                <h3 class="text-base font-bold text-white mb-1">SOLOG V2</h3>
                <p class="text-xs text-muted mb-4 leading-relaxed">Warehouse Management System with inventory, stock mutation, and REST API.</p>
                <div class="flex flex-wrap gap-1.5">
                  <TechBadge v-for="tech in projects[2].tech.slice(0, 3)" :key="tech" :label="tech" variant="accent" />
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
import { ref } from 'vue'
import TechBadge from '@/components/ui/TechBadge.vue'
import { projects } from '@/data/projects'

const hoveredProject = ref(null)
</script>

<style scoped>
.project-card {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease;
}
.project-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.5);
}
</style>
