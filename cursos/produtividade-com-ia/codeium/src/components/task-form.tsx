import { type FormEvent } from "react"

interface TaskFormProps {
    taskName: string
    onTaskNameChange: (event: React.ChangeEvent<HTMLInputElement>) => void
    onAddTask: (event: FormEvent<HTMLFormElement>) => void
}

export function TaskForm({ taskName, onTaskNameChange, onAddTask }: TaskFormProps) {
    return (
        <form onSubmit={onAddTask}>
            <input
                type="text"
                placeholder="New task"
                value={taskName}
                onChange={onTaskNameChange}
            />
            <button type="submit">Add Task</button>
        </form>
    )
}
