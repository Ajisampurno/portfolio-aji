<template>
  <!-- Floating Navbar -->
  <header
    class="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4 transition-all duration-500"
    :class="{ 'pt-2': scrolled }"
  >
    <nav
      class="relative flex items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-500"
      :class="scrolled ? 'navbar-scrolled' : 'navbar-top'"
    >
      <!-- Logo -->
      <a
        href="#home"
        @click.prevent="navigateTo('#home')"
        class="flex items-center gap-2 px-3 py-1.5 mr-2 rounded-xl hover:bg-white/5 transition-colors duration-200"
      >
        <div class="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-white">A</div>
        <span class="text-sm font-semibold text-white hidden sm:block">Aji</span>
      </a>

      <!-- Divider -->
      <div class="w-px h-4 bg-white/10 mr-2 hidden sm:block"></div>

      <!-- Nav Links -->
      <div class="flex items-center gap-1">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          @click.prevent="navigateTo(`#${item.id}`)"
          class="relative px-3 py-1.5 text-sm font-medium rounded-xl transition-all duration-200"
          :class="activeSection === item.id
            ? 'text-white bg-white/10'
            : 'text-white/50 hover:text-white/80 hover:bg-white/5'"
        >
          <span class="hidden md:block">{{ item.label }}</span>
          <span class="md:hidden text-base">{{ item.emoji }}</span>

          <!-- Active indicator dot -->
          <span
            v-if="activeSection === item.id"
            class="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
          ></span>
        </a>
      </div>

      <!-- CTA -->
      <div class="ml-2 pl-2 border-l border-white/10 hidden sm:block">
        <a
          href="#contact"
          @click.prevent="navigateTo('#contact')"
          class="px-4 py-1.5 text-sm font-semibold rounded-xl text-white transition-all duration-200"
          style="background: linear-gradient(135deg, #3B82F6, #6366F1);"
          @mouseenter="(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.4)'"
          @mouseleave="(e) => e.currentTarget.style.boxShadow = 'none'"
        >
          Hire Me
        </a>
      </div>

      <!-- Mobile menu button -->
      <button
        @click="mobileOpen = !mobileOpen"
        class="md:hidden ml-2 p-1.5 rounded-lg hover:bg-white/5 transition-colors"
      >
        <svg v-if="!mobileOpen" class="w-5 h-5 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
        <svg v-else class="w-5 h-5 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </nav>

    <!-- Mobile Dropdown -->
    <Transition name="mobile-menu">
      <div
        v-if="mobileOpen"
        class="absolute top-full mt-2 left-4 right-4 rounded-2xl overflow-hidden"
        style="background: rgba(17,17,19,0.95); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.08);"
      >
        <div class="p-3 flex flex-col gap-1">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            @click.prevent="navigateTo(`#${item.id}`); mobileOpen = false"
            class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200"
            :class="activeSection === item.id ? 'text-white bg-white/10' : 'text-white/60 hover:text-white hover:bg-white/5'"
          >
            <span class="text-base">{{ item.emoji }}</span>
            {{ item.label }}
          </a>
          <div class="mt-2 pt-2 border-t border-white/10">
            <a
              href="#contact"
              @click.prevent="navigateTo('#contact'); mobileOpen = false"
              class="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-semibold text-white"
              style="background: linear-gradient(135deg, #3B82F6, #6366F1);"
            >
              Let's Work Together
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useActiveSection } from '@/composables/useActiveSection'
import { useLenis } from '@/composables/useLenis'

const scrolled = ref(false)
const mobileOpen = ref(false)

const navItems = [
  { id: 'home', label: 'Home', emoji: '🏠' },
  { id: 'about', label: 'About', emoji: '👤' },
  { id: 'experience', label: 'Experience', emoji: '💼' },
  { id: 'projects', label: 'Projects', emoji: '🚀' },
  { id: 'skills', label: 'Skills', emoji: '⚡' },
  { id: 'contact', label: 'Contact', emoji: '✉️' },
]

const sectionIds = navItems.map((n) => n.id)
const { activeSection } = useActiveSection(sectionIds)
const { scrollTo } = useLenis()

const navigateTo = (target) => scrollTo(target)

const handleScroll = () => {
  scrolled.value = window.scrollY > 60
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.navbar-top {
  background: rgba(9, 9, 11, 0.5);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.navbar-scrolled {
  background: rgba(9, 9, 11, 0.85);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255,255,255,0.04);
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
