<script setup>
import { computed } from 'vue'
import { profile } from '@/data/profile'

// "Manoj Prabhu M" → "MP"
const initials = computed(() =>
  profile.name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join(''),
)

const stats = computed(() => [
  { value: profile.experience.replace(' years', ''), label: 'Years experience' },
  { value: profile.projects.length, label: 'Projects' },
  { value: profile.jobs.length, label: 'Companies' },
])
</script>

<template>
  <section class="relative overflow-hidden min-h-[calc(100vh-4rem)] flex items-center px-6 py-20 bg-cream">
    <!-- Background: grid + soft coloured glows -->
    <div class="absolute inset-0 bg-grid"></div>
    <div class="absolute -top-40 -left-40 w-[32rem] h-[32rem] rounded-full bg-gold-200/50 blur-3xl"></div>
    <div class="absolute top-1/3 -right-40 w-[28rem] h-[28rem] rounded-full bg-bronze-200/50 blur-3xl"></div>

    <div class="relative w-full max-w-5xl mx-auto grid md:grid-cols-[1fr_auto] gap-12 items-center">
      <div>
        <!-- "Open to work" pill with a pulsing dot -->
        <span
          class="inline-flex items-center gap-2 rounded-full border border-gold-200 bg-gold-50 px-4 py-1.5 text-sm font-medium text-gold-700 mb-8"
        >
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full rounded-full bg-gold-500 opacity-75 animate-ping"></span>
            <span class="relative inline-flex h-2 w-2 rounded-full bg-gold-500"></span>
          </span>
          Open to new opportunities
        </span>

        <h1 class="font-display text-5xl md:text-7xl font-bold tracking-tight text-stone-900 leading-[1.05] mb-6">
          Hi, I'm<br />
          <span class="text-gradient">{{ profile.name }}</span>
        </h1>

        <p class="text-xl md:text-2xl text-stone-700 mb-4">
          {{ profile.role }} based in {{ profile.location }}
        </p>
        <p class="text-lg text-stone-500 max-w-xl mb-10">{{ profile.tagline }}</p>

        <div class="flex flex-wrap gap-4 mb-14">
          <a
            href="#projects"
            class="rounded-full bg-gradient-to-r from-gold-500 to-gold-400 px-7 py-3 font-semibold text-white shadow-lg shadow-gold-500/25 hover:shadow-gold-500/40 hover:-translate-y-0.5 transition"
          >
            View Projects
          </a>
          <a
            :href="profile.linkedin"
            target="_blank"
            rel="noopener"
            class="rounded-full border border-stone-300 bg-cream px-7 py-3 font-semibold text-stone-900 hover:border-stone-900 transition"
          >
            LinkedIn ↗
          </a>
        </div>

        <!-- Stats -->
        <dl class="flex flex-wrap gap-10">
          <div v-for="stat in stats" :key="stat.label">
            <dt class="sr-only">{{ stat.label }}</dt>
            <dd class="font-display text-4xl font-bold text-stone-900">{{ stat.value }}</dd>
            <dd class="text-sm text-stone-500">{{ stat.label }}</dd>
          </div>
        </dl>
      </div>

      <!-- Photo, or initials when no photo is set -->
      <div class="hidden md:flex justify-center">
        <div class="relative w-72 h-72">
          <!-- Soft gold halo -->
          <div class="absolute inset-6 rounded-full bg-gold-200/60 blur-2xl"></div>

          <!-- Outer dashed ring, slowly rotating -->
          <div
            class="absolute inset-0 rounded-full border border-dashed border-gold-400/60 animate-[spin_40s_linear_infinite]"
          ></div>

          <!-- Thin gold ring around the photo / initials -->
          <div
            class="absolute inset-5 rounded-full p-[3px] bg-gradient-to-br from-gold-300 via-gold-600 to-gold-300 shadow-xl shadow-gold-900/15"
          >
            <img
              v-if="profile.photo"
              :src="profile.photo"
              :alt="profile.name"
              class="w-full h-full rounded-full object-cover"
            />
            <div
              v-else
              class="w-full h-full rounded-full bg-[#fffaf0] flex flex-col items-center justify-center"
            >
              <span class="font-display text-7xl font-bold tracking-tight text-gradient">{{ initials }}</span>
              <span class="mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-700">Full Stack</span>
            </div>
          </div>

          <!-- Floating tech chips -->
          <span
            class="absolute top-6 -left-4 card rounded-full px-3 py-1.5 text-xs font-semibold text-stone-700"
          >⚛️ React</span>
          <span
            class="absolute bottom-10 -left-8 card rounded-full px-3 py-1.5 text-xs font-semibold text-stone-700"
          >🟢 Vue.js</span>
          <span
            class="absolute top-1/2 -right-8 card rounded-full px-3 py-1.5 text-xs font-semibold text-stone-700"
          >🐍 FastAPI</span>
          <span
            class="absolute -bottom-2 right-8 card rounded-full px-3 py-1.5 text-xs font-semibold text-stone-700"
          >🔺 Laravel</span>
        </div>
      </div>
    </div>
  </section>
</template>
