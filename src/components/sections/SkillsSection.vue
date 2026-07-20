<template>
  <section id="skills" class="section-padding relative overflow-hidden" style="background: #09090B;">
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="orb orb-primary animate-float-slow" style="width: 400px; height: 400px; top: 0; right: 0; opacity: 0.2;"></div>
    </div>

    <div class="section-container relative z-10">
      <!-- Header -->
      <div class="mb-16 reveal">
        <div class="section-label">Skills & Expertise</div>
        <h2 class="section-title mb-4">
          Full Stack <span class="gradient-text">Capabilities</span><br />
          End to End
        </h2>
        <p class="section-subtitle">
          From database design to pixel-perfect UIs — a comprehensive skill set for building complete enterprise applications.
        </p>
      </div>

      <!-- Bento Skill Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="(category, index) in skillCategories"
          :key="category.id"
          class="glass glass-hover rounded-2xl p-6 reveal"
          :data-delay="index * 80"
          :style="{ '--hover-border': category.borderColor }"
        >
          <!-- Category header -->
          <div class="flex items-center gap-3 mb-5">
            <div
              class="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
              :style="{ background: category.bgColor, border: `1px solid ${category.borderColor}` }"
            >
              {{ categoryIcons[category.id] }}
            </div>
            <div>
              <p class="text-sm font-bold text-white">{{ category.label }}</p>
              <p class="text-xs text-muted">{{ category.skills.length }} skills</p>
            </div>
          </div>

          <!-- Skill tags -->
          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in category.skills"
              :key="skill"
              class="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-default hover:scale-105"
              :style="{
                background: category.bgColor,
                border: `1px solid ${category.borderColor}`,
                color: categoryColors[category.id],
              }"
            >
              {{ skill }}
            </span>
          </div>

          <!-- Skill bar (visual decoration) -->
          <div class="mt-5 h-px rounded-full overflow-hidden" style="background: rgba(255,255,255,0.05);">
            <div
              class="h-full rounded-full transition-all duration-1000"
              :style="{ width: proficiencyMap[category.id] + '%', background: `linear-gradient(90deg, ${categoryColors[category.id]}, transparent)` }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { skillCategories } from '@/data/skills'

const categoryIcons = {
  frontend: '⬡',
  backend: '⚙️',
  database: '🗄️',
  cloud: '☁️',
  tools: '🔧',
  soft: '🤝',
}

const categoryColors = {
  frontend: '#60A5FA',
  backend: '#A78BFA',
  database: '#34D399',
  cloud: '#22D3EE',
  tools: '#FB923C',
  soft: '#F9A8D4',
}

const proficiencyMap = {
  frontend: 85,
  backend: 90,
  database: 80,
  cloud: 70,
  tools: 88,
  soft: 95,
}
</script>
