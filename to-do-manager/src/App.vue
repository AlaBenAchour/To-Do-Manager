
<script setup lang="ts">
import { ref } from 'vue'

import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'

import { useTasks } from './composables/useTasks'
import type { Task } from './types/task'

// Récupérer la logique des tâches
const {
  tasks,
  addTask,
  updateTask,
  toggleTask,
  deleteTask,
} = useTasks()

// Tâche actuellement sélectionnée
const editingTask = ref<Task | null>(null)

// Sélectionner une tâche à modifier
function editTask(id: number | string) {
  const selected = tasks.value.find(
    (task) => task.id === id
  )

  if (selected) {
    editingTask.value = { ...selected }
  }
}

// Annuler la modification
function cancelEdit() {
  editingTask.value = null
}
</script>

<template>
  <div
    class="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white"
  >
    <Header />

    <main class="w-full flex-1 p-6">
      <div
        class="mx-auto grid w-full max-w-5xl items-start gap-6 lg:grid-cols-2"
      >
        <!-- Formulaire -->
        <TaskForm
          :editing-task="editingTask"
          @add="addTask"
          @update="updateTask"
          @cancel-edit="cancelEdit"
        />

        <!-- Liste des tâches -->
        <TaskList
          :tasks="tasks"
          @toggle="toggleTask"
          @delete="deleteTask"
          @edit="editTask"
        />
      </div>
    </main>

    <Footer />
  </div>
</template>
