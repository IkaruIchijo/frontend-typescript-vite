import type { Task } from '../models/Task'

export function generateTaskCardHtml(task: Task): string {
  return `
    <article class="task-card">
      <h3>${task.title}</h3>
      <p>Estado: ${task.status}</p>
      <p>Prioridad: ${task.priority}</p>
    </article>
  `
}