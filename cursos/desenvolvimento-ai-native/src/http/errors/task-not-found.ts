export class TaskNotFoundError extends Error {
  statusCode = 404

  constructor(id: string) {
    super(`Task with id "${id}" not found`)
    this.name = 'TaskNotFoundError'
  }
}
