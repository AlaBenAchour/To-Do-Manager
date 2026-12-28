<script setup>
// permet de calculer une valeur réactive automatiquement lorsque ses dépendances changent
import { computed } from 'vue'

const props = defineProps({
  variant: { type: String, default: 'primary' }, // primary | soft | ghost | danger
  size: { type: String, default: 'md' }, // sm | md | lg
  type: { type: String, default: 'button' },
  loading: Boolean,
  disabled: Boolean,
  block: Boolean,
})

const variants = {
  primary:
    'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-600 focus-visible:ring-indigo-200',
  soft: 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 focus-visible:ring-indigo-100',
  ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 focus-visible:ring-slate-200',
  danger: 'bg-rose-50 text-rose-600 hover:bg-rose-100 focus-visible:ring-rose-100',
}
const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
}

const classes = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-2xl font-medium',
  'transition duration-150 active:scale-[0.98]',
  'focus:outline-none focus-visible:ring-4',
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100',
  variants[props.variant],
  sizes[props.size],
  props.block && 'w-full',
])
</script>

<template>
  <button :type="type" :class="classes" :disabled="disabled || loading" :aria-busy="loading">
    <svg
      v-if="loading"
      class="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" class="opacity-25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>
    <slot />
  </button>
</template>