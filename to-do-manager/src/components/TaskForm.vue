
<script setup lang="ts">
import { ref, computed, watch } from 'vue'

import Input from './Input.vue'
import Dropdown from './Dropdown.vue'
import Button from './Button.vue'

import type { Task } from '../types/task'
import { Status } from '../types/task'

const props = defineProps<{
  editingTask: Task | null
}>()

const emit = defineEmits<{
  add: [payload: { title: string; status: Status }]
  update: [payload: { id: number | string; title: string; status: Status }]
  cancelEdit: []
}>()

const task = ref('')
const status = ref<Status>(Status.TODO)
const submitted = ref(false)

const isEditing = computed(() => props.editingTask !== null)

const statusOptions = [
  { label: 'To Do', value: Status.TODO },
  { label: 'In Progress', value: Status.IN_PROGRESS },
  { label: 'Done', value: Status.DONE },
]

// Charger les données de la tâche sélectionnée
watch(
  () => props.editingTask,
  (selectedTask) => {
    if (selectedTask) {
      task.value = selectedTask.title
      status.value = selectedTask.status
      submitted.value = false
    } else {
      clearForm()
    }
  }
)

// Validation
const taskError = computed(() =>
  submitted.value && !task.value.trim()
    ? 'La tâche est obligatoire.'
    : ''
)

const statusError = computed(() =>
  submitted.value && !status.value
    ? 'Choisis un statut.'
    : ''
)

// Soumission
function onSubmit() {
  submitted.value = true

  if (taskError.value || statusError.value || !status.value) {
    return
  }

  const payload = {
    title: task.value.trim(),
    status: status.value,
  }

  if (props.editingTask) {
    emit('update', {
      id: props.editingTask.id,
      ...payload,
    })

    emit('cancelEdit')
  } else {
    emit('add', payload)
  }

  clearForm()
}

// Réinitialisation
function clearForm() {
  task.value = ''
  status.value = Status.TODO
  submitted.value = false
}

function reset() {
  clearForm()

  if (props.editingTask) {
    emit('cancelEdit')
  }
}
</script>

<template>
  <form
    class="w-full space-y-5 rounded-3xl bg-white p-6 shadow-xl shadow-slate-900/5 dark:bg-slate-900 dark:shadow-black/20"
    @submit.prevent="onSubmit"
  >
    <!-- Header du formulaire -->
    <div class="flex items-center justify-between">
      <h1 class="text-lg font-semibold text-slate-800 dark:text-white">
        {{ isEditing ? 'Modify the task' : 'Task Manager' }}
      </h1>

      <span
        v-if="isEditing"
        class="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300"
      >
        Modification
      </span>
    </div>

    <!-- Task title -->
    <Input
      v-model="task"
      label="Task"
      placeholder="New task"
      :error="taskError"
    />

    <!-- Task status -->
    <Dropdown
      v-model="status"
      label="Status"
      :options="statusOptions"
      :error="statusError"
    />

    <!-- Actions -->
    <div class="flex gap-3">
      <Button
        variant="soft"
        class="flex-1"
        @click="reset"
      >
        {{ isEditing ? 'Cancel' : 'Reset' }}
      </Button>

      <Button
        type="submit"
        class="flex-1"
      >
        {{ isEditing ? 'Update' : 'Save' }}
      </Button>
    </div>
  </form>
</template>
