import UserContextProvider from "./context/UserContextProvider"
import Login from "./components/login"
import Profile from "./components/profile"

const App = () => {
  return (
    <div>

      <UserContextProvider>
        <h2>Context API </h2>
        <Login />
        <Profile />
      </UserContextProvider>

    </div>
  )
}

export default App
