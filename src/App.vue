<template>
  <div class="app-layout">
    <!-- Mouse glow effect background element (optional but highly premium) -->
    <div
      v-if="glowVisible"
      class="mouse-glow-bg"
      :style="{
        left: mouseX + 'px',
        top: mouseY + 'px'
      }"
    ></div>

    <!-- Navigation Header -->
    <AppNavbar />

    <!-- Main Content Sections -->
    <main>
      <!-- Home Section -->
      <HeroSection />

      <!-- About Section -->
      <AboutSection />

      <!-- Experience Section -->
      <ExperienceSection />

      <!-- Projects Section -->
      <ProjectsSection />

      <!-- Case Studies Section -->
      <CaseStudiesSection />

      <!-- Process Section -->
      <ProcessSection />

      <!-- Skills Section -->
      <SkillsSection />

      <!-- Tech Stack Section -->
      <TechStackSection />

      <!-- Contact Section -->
      <ContactSection />
    </main>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import AppNavbar from '@/components/layout/AppNavbar.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ExperienceSection from '@/components/sections/ExperienceSection.vue'
import ProjectsSection from '@/components/sections/ProjectsSection.vue'
import CaseStudiesSection from '@/components/sections/CaseStudiesSection.vue'
import ProcessSection from '@/components/sections/ProcessSection.vue'
import SkillsSection from '@/components/sections/SkillsSection.vue'
import TechStackSection from '@/components/sections/TechStackSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'

// Composables
import { useLenis } from '@/composables/useLenis'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useMouseGlow } from '@/composables/useMouseGlow'

const { init: initLenis, destroy: destroyLenis } = useLenis()
const { mouseX, mouseY, glowVisible } = useMouseGlow()

// Initialize Scroll Reveal observer
useScrollReveal()

onMounted(() => {
  // Initialize Lenis smooth scroll
  initLenis()
})

onUnmounted(() => {
  // Clean up Lenis
  destroyLenis()
})
</script>

<style>
/* App Layout Container styles */
.app-layout {
  min-height: 100vh;
  position: relative;
}

/* Mouse Glow Background Effect */
.mouse-glow-bg {
  position: fixed;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.05) 0%, rgba(59, 130, 246, 0.03) 40%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
  transform: translate(-50%, -50%);
  transition: opacity 0.5s ease;
}
</style>
