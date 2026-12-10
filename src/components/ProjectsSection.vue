<script setup>
import { profile } from '@/data/profile'
import SectionTitle from '@/components/SectionTitle.vue'
</script>

<template>
  <section id="projects" class="relative overflow-hidden px-6 py-24 bg-cream border-y border-stone-200">
    <div class="absolute bottom-0 -left-40 w-[32rem] h-[32rem] rounded-full bg-bronze-100/60 blur-3xl"></div>

    <div class="relative max-w-5xl mx-auto">
      <SectionTitle eyebrow="Projects" title="Things I've" highlight="built" />

      <div class="grid md:grid-cols-2 gap-6">
        <article
          v-for="(project, index) in profile.projects"
          :key="project.title"
          class="group card rounded-2xl p-7 flex flex-col hover:-translate-y-1 hover:border-gold-300 hover:shadow-xl hover:shadow-gold-500/10 transition duration-300"
        >
          <div class="flex items-center justify-between mb-5">
            <span class="font-display text-sm font-semibold text-stone-300">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <span
              class="text-xs font-semibold uppercase tracking-wider rounded-full px-3 py-1"
              :class="
                project.type === 'Self-learning'
                  ? 'bg-bronze-50 text-bronze-700'
                  : 'bg-gold-50 text-gold-700'
              "
            >
              {{ project.type }}
            </span>
          </div>

          <h3 class="font-display text-2xl font-semibold text-stone-900 mb-3 group-hover:text-gold-700 transition-colors">
            {{ project.title }}
          </h3>
          <p class="text-stone-600 leading-relaxed mb-6 flex-1">{{ project.description }}</p>

          <div class="flex flex-wrap gap-2">
            <span
              v-for="tech in project.tech"
              :key="tech"
              class="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700"
            >
              {{ tech }}
            </span>
          </div>
        </article>
      </div>

      <p class="mt-10 text-sm text-stone-500 text-center">
        Professional projects are in private company repositories, so the code isn't public.
      </p>
    </div>
  </section>
</template>
