import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { TaskForm } from "./task-form"

describe("TaskForm", () => {
    it("should render the text input and the submit button", () => {
        render(
            <TaskForm
                taskName=""
                onTaskNameChange={vi.fn()}
                onAddTask={vi.fn()}
            />
        )

        expect(screen.getByPlaceholderText("New task")).toBeInTheDocument()
        expect(screen.getByRole("button", { name: /add task/i })).toBeInTheDocument()
    })

    it("should display the current taskName value in the input", () => {
        render(
            <TaskForm
                taskName="Buy milk"
                onTaskNameChange={vi.fn()}
                onAddTask={vi.fn()}
            />
        )

        expect(screen.getByPlaceholderText("New task")).toHaveValue("Buy milk")
    })

    it("should call onTaskNameChange when the user types in the input", async () => {
        const onTaskNameChange = vi.fn()

        render(
            <TaskForm
                taskName=""
                onTaskNameChange={onTaskNameChange}
                onAddTask={vi.fn()}
            />
        )

        await userEvent.type(screen.getByPlaceholderText("New task"), "New task name")

        expect(onTaskNameChange).toHaveBeenCalled()
    })

    it("should call onAddTask when the form is submitted", async () => {
        const onAddTask = vi.fn()

        render(
            <TaskForm
                taskName="Buy milk"
                onTaskNameChange={vi.fn()}
                onAddTask={onAddTask}
            />
        )

        await userEvent.click(screen.getByRole("button", { name: /add task/i }))

        expect(onAddTask).toHaveBeenCalledTimes(1)
    })
})
