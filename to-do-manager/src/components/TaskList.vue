<script setup lang="ts">
import { ref, computed } from 'vue'
import TaskItem from './TaskItem.vue'
import type { Task } from '../types/task'
import { Status } from '../types/task'
import type { Filter } from '../types/task'


const props = defineProps<{
  tasks: Task[]
}>()

const emit = defineEmits<{
  toggle: [id: number | string]
  delete: [id: number | string]
  edit: [id: number | string]
}>()

const filters: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'To do', value: Status.TODO },
  { label: 'In progress', value: Status.IN_PROGRESS },
  { label: 'Done', value: Status.DONE },
]

const filter = ref<Filter>('all')

const filteredTasks = computed(() =>
  filter.value === 'all'
    ? props.tasks
    : props.tasks.filter(task => task.status === filter.value)
)
</script>

<template>
  <div class="space-y-4">

    <!-- Filtres -->
    <section
      class="rounded-2xl border border-slate-200 bg-white p-4 transition-colors
             dark:border-slate-700 dark:bg-slate-900"
    >
      <h2 class="mb-3 px-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
        Filter tasks
      </h2>

      <div
        role="group"
        aria-label="Filter tasks"
        class="grid grid-cols-4 gap-1"
      >
        <button
          v-for="f in filters"
          :key="f.value"
          type="button"
          :aria-pressed="filter === f.value"
          :class="[
            'rounded-full py-2 text-sm font-medium transition',
            'focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-100 dark:focus-visible:ring-indigo-900',
            filter === f.value
              ? 'bg-slate-100 text-slate-900 dark:bg-slate-700 dark:text-white'
              : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-200',
          ]"
          @click="filter = f.value"
        >
          {{ f.label }}
        </button>
      </div>
    </section>

    <!-- Liste des tâches -->
    <div
      v-if="filteredTasks.length"
      class="max-h-[250px] overflow-y-auto overscroll-contain touch-pan-y pr-2
             [scrollbar-width:thin]
             [scrollbar-color:#94a3b8_#f1f5f9]
             dark:[scrollbar-color:#64748b_#1e293b]"
    >
      <ul class="space-y-2">
        <TaskItem
          v-for="task in filteredTasks"
          :key="task.id"
          :task="task"
          @toggle="emit('toggle', $event)"
          @delete="emit('delete', $event)"
          @edit="emit('edit', $event)"
        />
      </ul>
    </div>

    <!-- Liste vide -->
    <p
      v-else
      class="rounded-2xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500
             dark:bg-slate-800 dark:text-slate-400"
    >
      {{
        tasks.length
          ? 'Aucune tâche dans cette catégorie.'
          : 'Aucune tâche pour le moment. Ajoute ta première tâche avec le formulaire.'
      }}
    </p>

  </div>
</template>