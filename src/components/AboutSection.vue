<script setup>
import { profile } from '@/data/profile'
import SectionTitle from '@/components/SectionTitle.vue'

const facts = [
  { icon: '📍', label: 'Location', value: profile.location },
  { icon: '💼', label: 'Experience', value: `${profile.experience} building web apps` },
  { icon: '🧩', label: 'Focus', value: 'Full stack: frontend, APIs and data' },
  { icon: '🌐', label: 'Work mode', value: 'Chennai office or remote' },
]
</script>

<template>
  <section id="about" class="relative px-6 py-24">
    <div class="max-w-5xl mx-auto">
      <SectionTitle eyebrow="About" title="A bit about" highlight="me" />

      <div class="grid md:grid-cols-[3fr_2fr] gap-10 items-start">
        <p class="text-lg leading-relaxed text-stone-600">{{ profile.about }}</p>

        <ul class="grid gap-4">
          <li v-for="fact in facts" :key="fact.label" class="card rounded-2xl p-5 flex gap-4 items-start">
            <span class="text-2xl" aria-hidden="true">{{ fact.icon }}</span>
            <div>
              <p class="text-xs font-medium uppercase tracking-wider text-stone-400">{{ fact.label }}</p>
              <p class="font-medium text-stone-900">{{ fact.value }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
