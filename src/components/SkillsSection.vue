<script setup>
import { profile } from '@/data/profile'
import SectionTitle from '@/components/SectionTitle.vue'
</script>

<template>
  <section id="skills" class="relative overflow-hidden px-6 py-24 bg-cream border-y border-stone-200">
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[40rem] h-72 rounded-full bg-gold-100/60 blur-3xl"></div>

    <div class="relative max-w-5xl mx-auto">
      <SectionTitle eyebrow="Skills" title="My tech" highlight="stack" />

      <div class="grid sm:grid-cols-2 gap-6">
        <div
          v-for="group in profile.skills"
          :key="group.category"
          class="card rounded-2xl p-7 hover:border-gold-300 transition-colors"
        >
          <div class="flex items-center gap-3 mb-5">
            <span class="text-2xl" aria-hidden="true">{{ group.icon }}</span>
            <h3 class="font-display text-xl font-semibold text-stone-900">{{ group.category }}</h3>
          </div>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in group.items"
              :key="skill"
              class="rounded-full border border-stone-200 bg-stone-50 px-3.5 py-1.5 text-sm text-stone-700 hover:border-gold-400 hover:bg-gold-50 hover:text-gold-700 transition-colors"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
