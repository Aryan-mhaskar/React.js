
import { useState } from "react"
import { useTodo } from "../contexts"

const TodoItem = ({ todo }) => {
    const { updateTodo, deleteTodo, toggleTodo } = useTodo()

    const [isTodoEditable, setisTodoEditable] = useState(false)
    const [todoMsg, setTodoMsg] = useState(todo.todo)

    const editTodo = () => {
        updateTodo(todo.id, { ...todo, todo: todoMsg })
        setisTodoEditable(false)
    }

    const toggleComplete = () => {
        toggleTodo(todo.id)
    }

    return (
        <div className={`flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl border transition-all duration-300 ${
            todo.completed
                ? "bg-green-50 border-green-200"
                : "bg-gray-50 border-gray-200 hover:shadow-md"
        }`}>

            {/* Checkbox */}
            <input
                type="checkbox"
                className="w-5 h-5 accent-indigo-600 cursor-pointer"
                checked={todo.completed}
                onChange={toggleComplete}
            />

            {/* Todo Input */}
            <input
                type="text"
                className={`flex-1 min-w-0 bg-transparent outline-none font-medium px-2 py-2 rounded-lg ${
                    isTodoEditable
                        ? "border border-indigo-400 bg-white"
                        : "border border-transparent"
                } ${
                    todo.completed
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                }`}
                value={todoMsg}
                onChange={(e) => setTodoMsg(e.target.value)}
                readOnly={!isTodoEditable}
            />

            {/* Edit / Save Button */}
            <button
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium text-sm transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                onClick={() => {
                    if (todo.completed) return

                    if (isTodoEditable) {
                        editTodo()
                    } else {
                        setisTodoEditable((prev) => !prev)
                    }
                }}
                disabled={todo.completed}
            >
                {isTodoEditable ? "Save" : "Edit"}
            </button>

            {/* Delete Button */}
            <button
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium text-sm transition"
                onClick={() => deleteTodo(todo.id)}
            >
                Delete
            </button>

        </div>
    )
}

export default TodoItem
