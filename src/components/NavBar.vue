<script setup>
import { ref } from 'vue'
import { profile } from '@/data/profile'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
]

const isOpen = ref(false)

function closeMenu() {
  isOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 bg-cream/80 backdrop-blur-lg border-b border-stone-200">
    <nav class="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
      <a href="#" class="font-display text-xl font-bold text-stone-900">
        {{ profile.nickname }}<span class="text-gold-500">.</span>
      </a>

      <!-- Desktop links -->
      <div class="hidden md:flex items-center gap-8">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
        >
          {{ link.label }}
        </a>
        <a
          href="#contact"
          class="text-sm font-medium rounded-full bg-stone-900 text-white px-5 py-2 hover:bg-gold-600 transition-colors"
        >
          Contact
        </a>
      </div>

      <!-- Mobile menu button -->
      <button
        class="md:hidden text-2xl text-stone-900"
        :aria-expanded="isOpen"
        aria-label="Toggle menu"
        @click="isOpen = !isOpen"
      >
        {{ isOpen ? '✕' : '☰' }}
      </button>
    </nav>

    <!-- Mobile links -->
    <div v-if="isOpen" class="md:hidden px-6 pb-4 flex flex-col gap-3">
      <a
        v-for="link in [...links, { label: 'Contact', href: '#contact' }]"
        :key="link.href"
        :href="link.href"
        class="text-stone-700 hover:text-gold-600"
        @click="closeMenu"
      >
        {{ link.label }}
      </a>
    </div>
  </header>
</template>
