import type { Task } from '../models/Task'
import { TaskPriority, TaskStatus } from '../models/Task'

interface ApiTask {
  userId: number
  id: number
  title: string
  completed: boolean
}

export async function getTasks(): Promise<Task[]> {
  const response = await fetch(
    'https://jsonplaceholder.typicode.com/todos?_limit=6'
  )

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`)
  }

  const data = (await response.json()) as ApiTask[]

  return data.map((item): Task => ({
    id: item.id,
    title: item.title,
    completed: item.completed,
    status: item.completed
      ? TaskStatus.COMPLETED
      : TaskStatus.PENDING,
    priority: TaskPriority.MEDIUM
  }))
}