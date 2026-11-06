
<script setup lang="ts">
import { computed, useId } from 'vue'

const props = defineProps({
  label: String,
  type: { type: String, default: 'text' },
  placeholder: String,
  hint: String,
  error: String,
  disabled: Boolean,
})

const model = defineModel()
const id = useId()

const describedBy = computed(() =>
  props.error || props.hint ? `${id}-desc` : undefined
)
</script>

<template>
  <div class="w-full">
    <!-- Label -->
    <label
      v-if="label"
      :for="id"
      class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200"
    >
      {{ label }}
    </label>

    <div class="relative">
      <!-- Prefix -->
      <span
        v-if="$slots.prefix"
        class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400 dark:text-slate-500"
      >
        <slot name="prefix" />
      </span>

      <!-- Input -->
      <input
        :id="id"
        v-model="model"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :aria-invalid="!!error"
        :aria-describedby="describedBy"
        :class="[
          'h-11 w-full rounded-2xl border border-transparent px-4 text-sm',
          'text-slate-800 placeholder:text-slate-400',
          'transition duration-150',
          'focus:outline-none focus:ring-4',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'dark:text-slate-100 dark:placeholder:text-slate-500',
          'dark:disabled:bg-slate-800',
          'dark:focus:bg-slate-800',
          $slots.prefix && 'pl-11',
          error
            ? 'bg-rose-50 focus:border-rose-300 focus:ring-rose-100 dark:bg-rose-950/30 dark:focus:border-rose-700 dark:focus:ring-rose-900/40'
            : 'bg-slate-100 hover:bg-slate-200/70 focus:bg-white focus:border-indigo-300 focus:ring-indigo-100 dark:bg-slate-800 dark:hover:bg-slate-700 dark:focus:border-indigo-500 dark:focus:ring-indigo-900/40',
        ]"
      />
    </div>

    <!-- Error / Hint -->
    <p
      v-if="error || hint"
      :id="`${id}-desc`"
      :class="[
        'mt-1.5 text-xs',
        error
          ? 'text-rose-600 dark:text-rose-400'
          : 'text-slate-500 dark:text-slate-400',
      ]"
      aria-live="polite"
    >
      {{ error || hint }}
    </p>
  </div>
</template>
