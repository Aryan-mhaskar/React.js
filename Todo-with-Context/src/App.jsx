import { useState } from "react"
import { TodoProvider } from "./contexts"

const App = () => {
  const [todos, setTodos] = useState([])

  const addTodo=(todo)=>{
    setTodos((prev)=>[{id:Date.now(),...todo},...prev])
  }

  const updateTodo=(id,todo)=>{
    setTodos((prev)=>prev.map((prevtodo)=>(prevtodo.id === id ? todo : prevtodo )))
  }

  const deleteTodo=(id)=>{
    setTodos((prev)=>prev.filter((prevtodo)=>prevtodo.id !== id))
  }

  const toggleTodo=(id)=>{
    setTodos((prev)=>prev.map((prevtodo)=>prevtodo.id === id ? {...prevtodo, completed:!prevtodo.completed} : prevtodo))
  }
  
  return (
    <TodoProvider value={{todos,addTodo,updateTodo,deleteTodo,toggleTodo}}>

    <div className="">
      <div className="">

        <h1 className="">
          Manage Todos
        </h1>

        <div className="">
          { }
        </div>

        <div className="">
          { }
        </div>

      </div>
    </div>

    </TodoProvider>
  )
}

export default App
