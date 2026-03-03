import { useState, type FormEvent } from "react"
import { TaskForm } from "./components/task-form"
import { TaskList } from "./components/task-list"

interface Task {
  id: number
  name: string
  completed: boolean
}

export function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [taskName, setTaskName] = useState("")

  /**
   * This function takes a task ID and toggles the completed status of the task.
   * It uses the map function to iterate over the tasks and update the completed status.
   * @param {number} taskId - The ID of the task to toggle completed status.
   */
  function handleTaskCompletion(taskId: number) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  /**
   * Handles the submission of the add task form.
   * Prevents the default form submission behavior.
   * Checks if the task name is empty, if so, it does nothing.
   * Creates a new task with the provided name and completed status of false.
   * Adds the new task to the task list.
   * Resets the task name to an empty string.
   */
  function handleAddTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (taskName.trim() === "") return

    const newTask: Task = {
      id: Date.now(),
      name: taskName,
      completed: false,
    }

    setTasks((prevTasks) => [...prevTasks, newTask])

    setTaskName("")
  }

  /**
   * Handles the change of the task name input field.
   * Updates the taskName state variable with the current input value.
   * @param {React.ChangeEvent<HTMLInputElement>} event - The change event triggered by the input field.
   */
  function handleTaskNameChange(event: React.ChangeEvent<HTMLInputElement>) {
    setTaskName(event.target.value)
  }

  /**
   * Handles the deletion of a task.
   * It takes a task ID as a parameter and removes the task from the task list.
   * @param {number} taskId - The ID of the task to delete.
   */
  function handleTaskDeletion(taskId: number) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId))
  }

  return (
    <div>
      <h1>To-doist</h1>

      <TaskForm
        taskName={taskName}
        onTaskNameChange={handleTaskNameChange}
        onAddTask={handleAddTask}
      />

      <TaskList
        tasks={tasks}
        onToggleCompletion={handleTaskCompletion}
        onDeleteTask={handleTaskDeletion}
      />
    </div>
  )
}