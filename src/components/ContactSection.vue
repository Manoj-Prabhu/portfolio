<script setup>
import { profile } from '@/data/profile'

const year = new Date().getFullYear()
</script>

<template>
  <section id="contact" class="px-6 py-24">
    <div
      class="relative overflow-hidden max-w-5xl mx-auto rounded-3xl bg-espresso px-8 py-16 text-center shadow-2xl shadow-stone-900/20"
    >
      <div class="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full bg-gold-500/30 blur-3xl"></div>
      <div class="absolute -bottom-24 right-0 w-80 h-48 rounded-full bg-bronze-500/25 blur-3xl"></div>

      <div class="relative">
        <p class="text-sm font-semibold tracking-[0.2em] uppercase text-gold-400 mb-4">Contact</p>
        <h2 class="font-display text-4xl md:text-5xl font-bold text-white tracking-tight mb-5">
          Let's build something
          <span class="bg-gradient-to-r from-gold-400 via-gold-300 to-bronze-400 bg-clip-text text-transparent">together</span>
        </h2>
        <p class="text-stone-400 mb-10 max-w-xl mx-auto">
          I'm open to full-time Full Stack Developer roles in Chennai or remote. Feel free to reach out.
        </p>

        <div class="flex flex-wrap justify-center gap-4">
          <a
            v-if="profile.email"
            :href="`mailto:${profile.email}`"
            class="rounded-full bg-gradient-to-r from-gold-400 to-gold-300 px-7 py-3 font-semibold text-stone-900 shadow-lg shadow-gold-500/25 hover:-translate-y-0.5 transition"
          >
            Email Me
          </a>
          <a
            :href="profile.linkedin"
            target="_blank"
            rel="noopener"
            class="rounded-full border border-white/20 px-7 py-3 font-semibold text-white hover:bg-cream/10 transition"
          >
            LinkedIn ↗
          </a>
          <a
            :href="profile.github"
            target="_blank"
            rel="noopener"
            class="rounded-full border border-white/20 px-7 py-3 font-semibold text-white hover:bg-cream/10 transition"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </div>
  </section>

  <footer class="border-t border-stone-200 px-6 py-8">
    <div class="max-w-5xl mx-auto flex flex-wrap justify-between gap-4 text-sm text-stone-500">
      <p>© {{ year }} {{ profile.name }}</p>
      <p>Built with Vue 3 and Tailwind CSS</p>
    </div>
  </footer>
</template>
