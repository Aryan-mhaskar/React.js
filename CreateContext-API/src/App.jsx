import { useState } from "react"
import Navbar from "./Components/Navbar"
import {ThemeContext} from "./context/ThemeContext"

const App = () => {

  const [theme, setTheme] = useState(false)

  return (
    <div>
      <ThemeContext.Provider value={{theme,setTheme}}>
        <Navbar/>
      </ThemeContext.Provider>
      
    </div>
  )
}

export default App
