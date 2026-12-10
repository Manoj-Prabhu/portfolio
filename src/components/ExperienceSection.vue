<script setup>
import { profile } from '@/data/profile'
import SectionTitle from '@/components/SectionTitle.vue'
</script>

<template>
  <section id="experience" class="relative px-6 py-24">
    <div class="max-w-5xl mx-auto">
      <SectionTitle eyebrow="Experience" title="Where I've" highlight="worked" />

      <ol class="relative ml-3">
        <!-- Gradient timeline line -->
        <span
          class="absolute left-0 top-2 bottom-2 w-0.5 bg-gradient-to-b from-gold-500 via-gold-400 to-bronze-500"
          aria-hidden="true"
        ></span>

        <li v-for="job in profile.jobs" :key="job.company" class="relative pl-10 pb-12 last:pb-0">
          <span
            class="absolute -left-[6px] top-2 w-3.5 h-3.5 rounded-full bg-gold-500 ring-4 ring-gold-100"
            aria-hidden="true"
          ></span>

          <div class="card rounded-2xl p-7 hover:border-stone-300 transition-colors">
            <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
              <h3 class="font-display text-xl font-semibold text-stone-900">{{ job.role }}</h3>
              <span class="text-sm font-medium rounded-full bg-gold-50 text-gold-700 px-3 py-1">
                {{ job.period }}
              </span>
            </div>
            <p class="font-medium text-bronze-600 mb-5">{{ job.company }}</p>
            <ul class="space-y-3">
              <li v-for="point in job.points" :key="point" class="flex gap-3 text-stone-600">
                <span class="text-gold-500 mt-0.5" aria-hidden="true">▹</span>
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
