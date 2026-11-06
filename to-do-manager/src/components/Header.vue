
<script setup lang="ts">
import { useDarkMode } from '../composables/useDarkMode'

const { isDark, toggleDarkMode } = useDarkMode()
</script>

<template>
  <header
    class="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4 transition-colors dark:border-slate-800 dark:bg-slate-950"
  >
    <!-- Logo -->
    <div class="flex items-center gap-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="m8 12 3 3 5-6" />
      </svg>

      <span class="text-lg font-bold text-slate-900 dark:text-white">
        Code2Work
      </span>
    </div>

    <!-- Titre -->
    <div>
      <span class="text-sm font-medium text-slate-600 dark:text-slate-300">
        To-Do Manager
      </span>
    </div>

    <!-- Dark Mode -->
    <button
      type="button"
      @click="toggleDarkMode"
      :aria-label="isDark ? 'Activer le mode clair' : 'Activer le mode sombre'"
      class="rounded-xl bg-white p-3 text-slate-700 shadow-sm transition hover:bg-slate-100 dark:bg-slate-800 dark:text-yellow-300 dark:hover:bg-slate-700"
    >
      <span v-if="isDark">☀️</span>
      <span v-else>🌙</span>
    </button>
  </header>
</template>
