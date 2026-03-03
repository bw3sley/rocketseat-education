import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { TaskList } from "./task-list"

const mockTasks = [
    { id: 1, name: "Buy groceries", completed: false },
    { id: 2, name: "Read a book", completed: true },
]

describe("TaskList", () => {
    it("should render all tasks", () => {
        render(
            <TaskList
                tasks={mockTasks}
                onToggleCompletion={vi.fn()}
                onDeleteTask={vi.fn()}
            />
        )

        expect(screen.getByText("Buy groceries")).toBeInTheDocument()
        expect(screen.getByText("Read a book")).toBeInTheDocument()
    })

    it("should render an empty list when no tasks are provided", () => {
        render(
            <TaskList
                tasks={[]}
                onToggleCompletion={vi.fn()}
                onDeleteTask={vi.fn()}
            />
        )

        expect(screen.queryAllByRole("listitem")).toHaveLength(0)
    })

    it("should call onToggleCompletion with the correct task id when a checkbox is clicked", async () => {
        const onToggleCompletion = vi.fn()

        render(
            <TaskList
                tasks={mockTasks}
                onToggleCompletion={onToggleCompletion}
                onDeleteTask={vi.fn()}
            />
        )

        const checkboxes = screen.getAllByRole("checkbox")
        await userEvent.click(checkboxes[0])

        expect(onToggleCompletion).toHaveBeenCalledTimes(1)
        expect(onToggleCompletion).toHaveBeenCalledWith(1)
    })

    it("should call onDeleteTask with the correct task id when delete button is clicked", async () => {
        const onDeleteTask = vi.fn()

        render(
            <TaskList
                tasks={mockTasks}
                onToggleCompletion={vi.fn()}
                onDeleteTask={onDeleteTask}
            />
        )

        const deleteButtons = screen.getAllByRole("button", { name: /deletar/i })
        await userEvent.click(deleteButtons[1])

        expect(onDeleteTask).toHaveBeenCalledTimes(1)
        expect(onDeleteTask).toHaveBeenCalledWith(2)
    })

    it("should render completed tasks with data-completed attribute set to true", () => {
        render(
            <TaskList
                tasks={mockTasks}
                onToggleCompletion={vi.fn()}
                onDeleteTask={vi.fn()}
            />
        )

        const listItems = screen.getAllByRole("listitem")

        expect(listItems[0]).toHaveAttribute("data-completed", "false")
        expect(listItems[1]).toHaveAttribute("data-completed", "true")
    })
})
