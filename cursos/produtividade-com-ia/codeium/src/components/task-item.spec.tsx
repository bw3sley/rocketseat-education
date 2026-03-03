import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { TaskItem } from "./task-item"

const mockTask = {
    id: 1,
    name: "Buy groceries",
    completed: false,
}

describe("TaskItem", () => {
    it("should render the task name", () => {
        render(
            <TaskItem
                task={mockTask}
                onToggleCompletion={vi.fn()}
                onDeleteTask={vi.fn()}
            />
        )

        expect(screen.getByText("Buy groceries")).toBeInTheDocument()
    })

    it("should render an unchecked checkbox when task is not completed", () => {
        render(
            <TaskItem
                task={mockTask}
                onToggleCompletion={vi.fn()}
                onDeleteTask={vi.fn()}
            />
        )

        expect(screen.getByRole("checkbox")).not.toBeChecked()
    })

    it("should render a checked checkbox when task is completed", () => {
        render(
            <TaskItem
                task={{ ...mockTask, completed: true }}
                onToggleCompletion={vi.fn()}
                onDeleteTask={vi.fn()}
            />
        )

        expect(screen.getByRole("checkbox")).toBeChecked()
    })

    it("should call onToggleCompletion with the task id when checkbox is clicked", async () => {
        const onToggleCompletion = vi.fn()

        render(
            <TaskItem
                task={mockTask}
                onToggleCompletion={onToggleCompletion}
                onDeleteTask={vi.fn()}
            />
        )

        await userEvent.click(screen.getByRole("checkbox"))

        expect(onToggleCompletion).toHaveBeenCalledTimes(1)
        expect(onToggleCompletion).toHaveBeenCalledWith(1)
    })

    it("should call onDeleteTask with the task id when delete button is clicked", async () => {
        const onDeleteTask = vi.fn()

        render(
            <TaskItem
                task={mockTask}
                onToggleCompletion={vi.fn()}
                onDeleteTask={onDeleteTask}
            />
        )

        await userEvent.click(screen.getByRole("button", { name: /deletar/i }))

        expect(onDeleteTask).toHaveBeenCalledTimes(1)
        expect(onDeleteTask).toHaveBeenCalledWith(1)
    })

    it("should set data-completed attribute to false when task is not completed", () => {
        render(
            <TaskItem
                task={mockTask}
                onToggleCompletion={vi.fn()}
                onDeleteTask={vi.fn()}
            />
        )

        expect(screen.getByRole("listitem")).toHaveAttribute("data-completed", "false")
    })

    it("should set data-completed attribute to true when task is completed", () => {
        render(
            <TaskItem
                task={{ ...mockTask, completed: true }}
                onToggleCompletion={vi.fn()}
                onDeleteTask={vi.fn()}
            />
        )

        expect(screen.getByRole("listitem")).toHaveAttribute("data-completed", "true")
    })
})
