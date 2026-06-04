import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { Task } from '../http/schemas/tasks'

function getDbPath(dbPath?: string) {
  return dbPath ?? process.env.TASKS_DB_PATH ?? resolve(process.cwd(), 'src/db/tasks.json')
}

export async function readTasks(dbPath?: string): Promise<Task[]> {
  try {
    const data = await readFile(getDbPath(dbPath), 'utf8')
    return JSON.parse(data) as Task[]
  } catch {
    return []
  }
}

export async function writeTasks(tasks: Task[], dbPath?: string): Promise<void> {
  await writeFile(getDbPath(dbPath), JSON.stringify(tasks, null, 2), 'utf8')
}
