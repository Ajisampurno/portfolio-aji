<template>
  <section id="about" class="section-padding relative overflow-hidden" style="background: #09090B;">
    <!-- Background -->
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="orb orb-secondary animate-float-slow" style="width: 500px; height: 500px; top: -100px; right: -100px; opacity: 0.25;"></div>
    </div>

    <div class="section-container relative z-10">
      <!-- Header -->
      <div class="mb-16 reveal">
        <div class="section-label">About Me</div>
        <h2 class="section-title mb-6">
          Crafting <span class="gradient-text">Enterprise</span><br />
          Solutions with Precision
        </h2>
        <p class="section-subtitle">
          Full Stack Developer passionate about building scalable, maintainable systems that solve real business problems.
        </p>
      </div>

      <!-- Content Grid -->
      <div class="grid lg:grid-cols-2 gap-12 items-start mb-16">
        <!-- Bio text -->
        <div class="reveal" data-delay="100">
          <div class="glass p-8 rounded-2xl h-full">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style="background: rgba(59,130,246,0.15);">👨‍💻</div>
              <div>
                <p class="text-sm font-semibold text-white">Professional Profile</p>
                <p class="text-xs text-muted">Full Stack Developer</p>
              </div>
            </div>

            <p class="text-muted leading-relaxed mb-6">
              Full Stack Developer with experience building <span class="text-white font-medium">enterprise web applications</span> using
              Laravel, Vue.js, PostgreSQL, REST APIs, Docker, Git, and AWS S3.
            </p>
            <p class="text-muted leading-relaxed mb-6">
              Experienced in <span class="text-white font-medium">backend architecture</span>, frontend development,
              database optimization, API integration, debugging, deployment, and collaborative software development.
            </p>
            <p class="text-muted leading-relaxed">
              I'm particularly passionate about writing <span class="text-white font-medium">clean, maintainable code</span>
              and designing systems that scale with business growth while keeping the user experience at the center.
            </p>

            <!-- Highlight tags -->
            <div class="flex flex-wrap gap-2 mt-8">
              <span v-for="tag in highlights" :key="tag" class="tech-badge">{{ tag }}</span>
            </div>
          </div>
        </div>

        <!-- Values/approach cards -->
        <div class="grid gap-4 reveal" data-delay="200">
          <div
            v-for="value in values"
            :key="value.title"
            class="glass glass-hover p-5 rounded-2xl flex items-start gap-4"
          >
            <div class="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" :style="{ background: value.bg }">
              {{ value.icon }}
            </div>
            <div>
              <p class="text-sm font-semibold text-white mb-1">{{ value.title }}</p>
              <p class="text-xs text-muted leading-relaxed">{{ value.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          v-for="(stat, index) in stats"
          :key="stat.label"
          class="glass glass-hover p-6 rounded-2xl text-center reveal"
          :data-delay="index * 100"
        >
          <div class="text-4xl font-bold mb-2" :class="stat.colorClass">
            <AnimatedCounter :target="stat.value" :suffix="stat.suffix" :delay="index * 200" />
          </div>
          <p class="text-sm text-muted font-medium">{{ stat.label }}</p>
          <div class="mt-3 w-8 h-0.5 mx-auto rounded-full" :style="{ background: stat.color }"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import AnimatedCounter from '@/components/ui/AnimatedCounter.vue'

const highlights = [
  'Backend Architecture', 'Frontend Development', 'Database Design',
  'API Integration', 'Performance Optimization', 'Team Collaboration',
]

const values = [
  {
    icon: '🏗️',
    title: 'Clean Architecture',
    desc: 'Code that is readable, maintainable, and follows solid engineering principles.',
    bg: 'rgba(59, 130, 246, 0.12)',
  },
  {
    icon: '⚡',
    title: 'Performance First',
    desc: 'Optimized queries, efficient API design, and fast frontend rendering.',
    bg: 'rgba(6, 182, 212, 0.12)',
  },
  {
    icon: '🔒',
    title: 'Security Minded',
    desc: 'Secure authentication, input validation, and data protection best practices.',
    bg: 'rgba(99, 102, 241, 0.12)',
  },
  {
    icon: '🤝',
    title: 'Collaborative Spirit',
    desc: 'Effective teamwork with developers, BAs, QA, and product stakeholders.',
    bg: 'rgba(52, 211, 153, 0.12)',
  },
]

const stats = [
  { label: 'Years Experience', value: 3, suffix: '+', colorClass: 'text-primary', color: '#3B82F6' },
  { label: 'Companies Worked', value: 3, suffix: '', colorClass: 'text-secondary', color: '#6366F1' },
  { label: 'Projects Delivered', value: 12, suffix: '+', colorClass: 'text-accent', color: '#06B6D4' },
  { label: 'Technologies', value: 20, suffix: '+', colorClass: 'text-emerald-400', color: '#34D399' },
]
</script>
