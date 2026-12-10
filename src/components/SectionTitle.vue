<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  highlight: { type: String, default: '' },
})
</script>

<template>
  <div class="mb-12">
    <p class="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] uppercase text-gold-600 mb-3">
      <span class="h-px w-8 bg-gold-600"></span>
      {{ eyebrow }}
    </p>
    <h2 class="font-display text-4xl md:text-5xl font-bold text-stone-900 tracking-tight">
      {{ title }} <span class="text-gradient">{{ highlight }}</span>
    </h2>
  </div>
</template>
