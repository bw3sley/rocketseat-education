import { TaskItem } from "./task-item"

interface Task {
    id: number
    name: string
    completed: boolean
}

interface TaskListProps {
    tasks: Task[]
    onToggleCompletion: (taskId: number) => void
    onDeleteTask: (taskId: number) => void
}

export function TaskList({ tasks, onToggleCompletion, onDeleteTask }: TaskListProps) {
    return (
        <ul>
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggleCompletion={onToggleCompletion}
                    onDeleteTask={onDeleteTask}
                />
            ))}
        </ul>
    )
}
