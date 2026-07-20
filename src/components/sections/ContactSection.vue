<template>
  <section id="contact" class="section-padding relative overflow-hidden" style="background: #09090B;">
    <!-- Background Orbs -->
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="orb orb-primary animate-float" style="width: 500px; height: 500px; bottom: -200px; left: -100px; opacity: 0.15;"></div>
      <div class="orb orb-secondary animate-float-slow" style="width: 400px; height: 400px; top: -100px; right: -100px; opacity: 0.15;"></div>
    </div>

    <div class="section-container relative z-10">
      <!-- Header -->
      <div class="mb-16 text-center reveal">
        <div class="section-label mx-auto">Get In Touch</div>
        <h2 class="section-title mb-4">
          Let's Work <span class="gradient-text">Together</span>
        </h2>
        <p class="section-subtitle mx-auto text-center">
          Have an exciting project, a role to fill, or just want to chat about system architecture? Feel free to reach out!
        </p>
      </div>

      <!-- Contact Content Grid -->
      <div class="grid lg:grid-cols-12 gap-8 items-stretch">
        <!-- Direct Contacts info -->
        <div class="lg:col-span-5 flex flex-col gap-4 reveal">
          <div class="glass p-8 rounded-2xl flex-1 flex flex-col justify-between">
            <div>
              <h3 class="text-xl font-bold text-white mb-2">Connect Directly</h3>
              <p class="text-sm text-muted mb-8">
                Prefer direct communication? Reach out via email, social channels, or chat. I'll get back to you as soon as possible.
              </p>

              <div class="space-y-4">
                <!-- Email -->
                <a
                  :href="'mailto:' + personal.email"
                  class="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-white/5 border border-transparent hover:border-white/5 group"
                >
                  <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg text-primary group-hover:scale-110 transition-transform">
                    ✉️
                  </div>
                  <div>
                    <p class="text-xs text-muted font-medium">Email Address</p>
                    <p class="text-sm font-semibold text-white group-hover:text-primary transition-colors">{{ personal.email }}</p>
                  </div>
                </a>

                <!-- LinkedIn -->
                <a
                  :href="personal.linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-white/5 border border-transparent hover:border-white/5 group"
                >
                  <div class="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-lg text-secondary group-hover:scale-110 transition-transform">
                    💼
                  </div>
                  <div>
                    <p class="text-xs text-muted font-medium">LinkedIn</p>
                    <p class="text-sm font-semibold text-white group-hover:text-secondary transition-colors">aji-sampurno-149576334</p>
                  </div>
                </a>

                <!-- GitHub -->
                <a
                  :href="personal.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-white/5 border border-transparent hover:border-white/5 group"
                >
                  <div class="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-lg text-accent group-hover:scale-110 transition-transform">
                    🐙
                  </div>
                  <div>
                    <p class="text-xs text-muted font-medium">GitHub</p>
                    <p class="text-sm font-semibold text-white group-hover:text-accent transition-colors">ajisampurno</p>
                  </div>
                </a>

                <!-- WhatsApp -->
                <a
                  :href="personal.whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-white/5 border border-transparent hover:border-white/5 group"
                >
                  <div class="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-lg text-green-400 group-hover:scale-110 transition-transform">
                    💬
                  </div>
                  <div>
                    <p class="text-xs text-muted font-medium">WhatsApp</p>
                    <p class="text-sm font-semibold text-white group-hover:text-green-400 transition-colors">Send a Message</p>
                  </div>
                </a>
              </div>
            </div>

            <!-- Availability banner -->
            <div class="mt-8 p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-3">
              <div class="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse flex-shrink-0"></div>
              <p class="text-xs font-medium text-green-400">Available for new opportunities & freelance projects</p>
            </div>
          </div>
        </div>

        <!-- Contact Form Card -->
        <div class="lg:col-span-7 reveal" data-delay="100">
          <div class="glass p-8 rounded-2xl h-full">
            <h3 class="text-xl font-bold text-white mb-2">Send a Message</h3>
            <p class="text-sm text-muted mb-8">
              Got a question, proposal, or feedback? Drop me a line here.
            </p>

            <form @submit.prevent="handleSubmit" class="space-y-5">
              <div class="grid sm:grid-cols-2 gap-4">
                <!-- Name -->
                <div class="flex flex-col gap-1.5">
                  <label for="name" class="text-xs font-semibold text-muted uppercase tracking-wider">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    v-model="form.name"
                    required
                    placeholder="John Doe"
                    class="form-input"
                  />
                </div>

                <!-- Email -->
                <div class="flex flex-col gap-1.5">
                  <label for="email" class="text-xs font-semibold text-muted uppercase tracking-wider">Your Email</label>
                  <input
                    id="email"
                    type="email"
                    v-model="form.email"
                    required
                    placeholder="john@example.com"
                    class="form-input"
                  />
                </div>
              </div>

              <!-- Subject -->
              <div class="flex flex-col gap-1.5">
                <label for="subject" class="text-xs font-semibold text-muted uppercase tracking-wider">Subject</label>
                <input
                  id="subject"
                  type="text"
                  v-model="form.subject"
                  required
                  placeholder="Project Collaboration"
                  class="form-input"
                />
              </div>

              <!-- Message -->
              <div class="flex flex-col gap-1.5">
                <label for="message" class="text-xs font-semibold text-muted uppercase tracking-wider">Message</label>
                <textarea
                  id="message"
                  v-model="form.message"
                  required
                  rows="5"
                  placeholder="Hi Aji, I'd love to talk to you about..."
                  class="form-input resize-none"
                ></textarea>
              </div>

              <!-- Submit button -->
              <div class="flex justify-end pt-2">
                <button
                  type="submit"
                  :disabled="loading || sent"
                  class="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <span v-if="loading">Sending...</span>
                  <span v-else-if="sent">Message Sent! ✓</span>
                  <span v-else class="flex items-center gap-2">
                    Send Message
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                    </svg>
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Footer Copyright Section -->
      <div class="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <p>© {{ new Date().getFullYear() }} {{ personal.name }}. All rights reserved.</p>
        <p>Built with Vue 3, Vite, and TailwindCSS.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { personal } from '@/data/personal'

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const loading = ref(false)
const sent = ref(false)

const handleSubmit = () => {
  loading.value = true
  // Simulate network request
  setTimeout(() => {
    loading.value = false
    sent.value = true
    
    // Construct WhatsApp message URL and redirect
    const formattedText = `*Nama:* ${form.name}
*Email:* ${form.email}
*Subjek:* ${form.subject}

*Pesan:*
${form.message}`
    
    const whatsappUrl = `${personal.whatsapp}?text=${encodeURIComponent(formattedText)}`
    window.open(whatsappUrl, '_blank')

    // Reset form fields
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
    
    // Reset success message state after 5 seconds
    setTimeout(() => {
      sent.value = false
    }, 5000)
  }, 1000)
}
</script>

<style scoped>
.form-input {
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  color: #fff;
  font-size: 14px;
  transition: all 0.2s ease;
}

.form-input:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(59, 130, 246, 0.5);
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.25);
}
</style>
