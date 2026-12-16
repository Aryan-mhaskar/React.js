
import { useState } from "react"
import { useTodo } from "../contexts"

const TodoForm = () => {
    const [todo, setTodo] = useState("")

    const { addTodo } = useTodo()

    const add = (e) => {
        e.preventDefault()

        if (!todo.trim()) return

        addTodo({ todo: todo.trim(), completed: false })
        setTodo("")
    }

    return (
        <form
            onSubmit={add}
            className="flex flex-col sm:flex-row items-center gap-3 w-full"
        >
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full flex-1 px-5 py-3 rounded-xl border border-gray-300 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
            />

            <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-md transition duration-200 active:scale-95"
            >
                + Add
            </button>
        </form>
    )
}

export default TodoForm
