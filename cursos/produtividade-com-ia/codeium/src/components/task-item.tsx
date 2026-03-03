interface Task {
    id: number
    name: string
    completed: boolean
}

interface TaskItemProps {
    task: Task
    onToggleCompletion: (taskId: number) => void
    onDeleteTask: (taskId: number) => void
}

export function TaskItem({ task, onToggleCompletion, onDeleteTask }: TaskItemProps) {
    return (
        <li data-completed={task.completed}>
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleCompletion(task.id)}
            />

            <span>{task.name}</span>

            <button onClick={() => onDeleteTask(task.id)}>
                Deletar
            </button>
        </li>
    )
}
