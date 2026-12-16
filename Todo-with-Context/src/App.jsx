
import { useEffect, useState } from "react"
import { TodoProvider } from "./contexts"
import { TodoForm, TodoItem } from "./components"

const App = () => {
  const [todos, setTodos] = useState([])

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev])
  }

  const updateTodo = (id, todo) => {
    setTodos((prev) =>
      prev.map((prevtodo) =>
        prevtodo.id === id ? todo : prevtodo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) =>
      prev.filter((prevtodo) => prevtodo.id !== id)
    )
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((prevtodo) =>
        prevtodo.id === id
          ? { ...prevtodo, completed: !prevtodo.completed }
          : prevtodo
      )
    )
  }

  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos"))
    if (storedTodos && storedTodos.length > 0) {
      setTodos(storedTodos)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleTodo }}>
      <div className="min-h-screen bg-linear-to-br from-indigo-100 via-purple-100 to-pink-100 px-4 py-12">
        <div className="max-w-2xl mx-auto">

          <h1 className="text-4xl sm:text-5xl font-extrabold text-center text-gray-800 mb-3">
            Manage Todos
          </h1>

          <p className="text-center text-gray-500 mb-10">
            Organize your tasks and stay productive.
          </p>

          <div className="bg-white rounded-2xl shadow-xl p-5 sm:p-8">

            <div className="mb-8">
              <TodoForm />
            </div>

            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-gray-800">
                My Tasks
              </h2>
              <span className="bg-indigo-100 text-indigo-700 text-sm font-semibold px-3 py-1 rounded-full">
                {todos.length} Tasks
              </span>
            </div>

            <div className="space-y-3">
              {todos.length > 0 ? (
                todos.map((todo) => (
                  <div key={todo.id}>
                    <TodoItem todo={todo} />
                  </div>
                ))
              ) : (
                <div className="text-center py-10">
                  <div className="text-5xl mb-3">📝</div>
                  <p className="text-gray-500 font-medium">
                    No tasks yet!
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    Add your first task above.
                  </p>
                </div>
              )}
            </div>

          </div>

          <p className="text-center text-gray-400 text-sm mt-6">
            Stay focused. One task at a time.
          </p>

        </div>
      </div>
    </TodoProvider>
  )
}

export default App
