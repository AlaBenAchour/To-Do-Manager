
<script setup lang="ts">
import { computed } from 'vue'
import type { Task } from '../types/task'
import { Status } from '../types/task'

const props = defineProps<{
  task: Task
}>()

const emit = defineEmits<{
  toggle: [id: number | string]
  delete: [id: number | string]
  edit: [id: number | string]
}>()

const statusLabels: Record<Status, string> = {
  [Status.TODO]: 'To do',
  [Status.IN_PROGRESS]: 'In progress',
  [Status.DONE]: 'Done',
}

const statusStyles: Record<Status, string> = {
  [Status.TODO]:
    'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',

  [Status.IN_PROGRESS]:
    'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',

  [Status.DONE]:
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
}

const isDone = computed(() => props.task.status === Status.DONE)
</script>

<template>
  <li
    class="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
  >
    <!-- Checkbox -->
    <button
      type="button"
      role="checkbox"
      :aria-checked="isDone"
      :aria-label="isDone ? 'Marquer comme à faire' : 'Marquer comme terminée'"
      :class="[
        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition',
        isDone
          ? 'border-emerald-500 bg-emerald-500 text-white'
          : 'border-slate-300 bg-white hover:border-indigo-400 dark:border-slate-500 dark:bg-slate-700',
      ]"
      @click="emit('toggle', task.id)"
    >
      <svg
        v-if="isDone"
        class="h-3.5 w-3.5"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m4.5 10.5 3.5 3.5 7.5-8" />
      </svg>
    </button>

    <!-- Titre -->
    <span
      :class="[
        'min-w-0 flex-1 truncate text-sm font-medium',
        isDone
          ? 'text-slate-600 line-through dark:text-slate-400'
          : 'text-slate-900 dark:text-slate-100',
      ]"
    >
      {{ task.title }}
    </span>

    <!-- Statut -->
    <span
      :class="[
        'shrink-0 rounded-full px-2.5 py-1 text-xs font-medium',
        statusStyles[task.status],
      ]"
    >
      {{ statusLabels[task.status] }}
    </span>

    <!-- Modifier -->
    <button
      type="button"
      :aria-label="`Modifier la tâche ${task.title}`"
      class="shrink-0 rounded-xl p-2 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-indigo-900/40 dark:hover:text-indigo-300"
      @click="emit('edit', task.id)"
    >
      <svg
        class="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
      </svg>
    </button>

    <!-- Supprimer -->
    <button
      type="button"
      :aria-label="`Supprimer la tâche ${task.title}`"
      class="shrink-0 rounded-xl p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-900/40 dark:hover:text-rose-300"
      @click="emit('delete', task.id)"
    >
      <svg
        class="h-4 w-4"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M4 6h12M8 6V4h4v2m-6 0 .6 10h6.8L14 6" />
      </svg>
    </button>
  </li>
</template>
