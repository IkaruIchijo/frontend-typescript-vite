import './style.css'

import { generateTaskCardHtml } from './components/TaskCard'
import { TaskPriority, TaskStatus } from './models/Task'
import type { Task } from './models/Task'
import { getTasks } from './services/TaskService'

async function loadTasks(): Promise<void> {
  const container = document.getElementById('task-list')

  if (container === null) {
    return
  }

  container.innerHTML = '<p>Cargando tareas...</p>'

  try {
    const tasks = await getTasks()

    container.innerHTML = ''

    if (tasks.length === 0) {
      container.innerHTML = '<p>No hay tareas disponibles.</p>'
      return
    }

    tasks.forEach((task) => {
      container.innerHTML += generateTaskCardHtml(task)
    })
  } catch (error: unknown) {
    console.error('Error al cargar las tareas:', error)

    const message =
      error instanceof Error
        ? error.message
        : 'Ocurrió un error desconocido'

    container.innerHTML = `
      <div class="error-message">
        <p>No fue posible cargar las tareas.</p>
        <small>${message}</small>
      </div>
    `
  }
}

function setupTaskForm(): void {
  const form = document.getElementById(
    'task-form'
  ) as HTMLFormElement | null

  if (form === null) {
    return
  }

  form.addEventListener('submit', (event: SubmitEvent) => {
    event.preventDefault()

    const titleInput = document.getElementById(
      'task-title'
    ) as HTMLInputElement | null

    const prioritySelect = document.getElementById(
      'task-priority'
    ) as HTMLSelectElement | null

    const message = document.getElementById('form-message')

    if (
      titleInput === null ||
      prioritySelect === null ||
      message === null
    ) {
      return
    }

    const title = titleInput.value.trim()

    if (title.length === 0) {
      message.textContent = 'Debes ingresar un título para la tarea.'
      return
    }

    const newTask: Task = {
      id: Date.now(),
      title,
      completed: false,
      status: TaskStatus.PENDING,
      priority: prioritySelect.value as TaskPriority
    }

    const container = document.getElementById('task-list')

    if (container === null) {
      return
    }

    container.innerHTML =
      generateTaskCardHtml(newTask) + container.innerHTML

    message.textContent = 'Tarea agregada correctamente.'

    form.reset()
  })
}

document.addEventListener('DOMContentLoaded', () => {
  void loadTasks()
  setupTaskForm()
})