
import { ref, watch } from 'vue'
import type { Task } from '../types/task'
import { Status } from '../types/task'

const STORAGE_KEY = 'code2work-tasks'

type TaskPayload = {
  title: string
  status: Status
}

type UpdateTaskPayload = TaskPayload & {
  id: number | string
}

// Vérifier les données récupérées
function isValidTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) return false

  const task = value as Record<string, unknown>

  return (
    (typeof task.id === 'number' || typeof task.id === 'string') &&
    typeof task.title === 'string' &&
    Object.values(Status).includes(task.status as Status)
  )
}

// Charger les tâches depuis LocalStorage
function loadTasks(): Task[] {
  if (typeof window === 'undefined') return []

  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY)

    if (!storedTasks) return []

    const parsed: unknown = JSON.parse(storedTasks)

    if (!Array.isArray(parsed)) return []

    return parsed.filter(isValidTask)
  } catch (error) {
    console.error('Erreur lors du chargement des tâches :', error)
    return []
  }
}

export function useTasks() {
  // Initialisation depuis LocalStorage
  const tasks = ref<Task[]>(loadTasks())

  // Sauvegarder automatiquement chaque modification
  watch(
    tasks,
    (newTasks) => {
      if (typeof window === 'undefined') return

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks))
      } catch (error) {
        console.error('Erreur lors de la sauvegarde des tâches :', error)
      }
    },
    { deep: true }
  )

  // Ajouter une tâche
  function addTask(payload: TaskPayload) {
    tasks.value.unshift({
      id: Date.now(),
      ...payload,
    })
  }

  // Modifier une tâche
  function updateTask(payload: UpdateTaskPayload) {
    const index = tasks.value.findIndex(
      (task) => task.id === payload.id
    )

    if (index === -1) return

    tasks.value[index] = {
      ...tasks.value[index],
      title: payload.title,
      status: payload.status,
    }
  }

  // Changer le statut
  function toggleTask(id: number | string) {
    const task = tasks.value.find((task) => task.id === id)

    if (!task) return

    task.status =
      task.status === Status.DONE
        ? Status.TODO
        : Status.DONE
  }

  // Supprimer une tâche
  function deleteTask(id: number | string) {
    tasks.value = tasks.value.filter(
      (task) => task.id !== id
    )
  }

  return {
    tasks,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
  }
}
