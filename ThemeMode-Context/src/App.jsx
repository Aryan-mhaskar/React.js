import { useEffect, useState } from 'react'
import { ThemeProvider } from './contexts/Theme'
import Themebtn from './components/Themebtn'
import Card from './components/Card'

const App = () => {
  const [themeMode, setThemeMode] = useState("light")

  const lightTheme = () => {
    setThemeMode("light")
  }

  const darkTheme = () => {
    setThemeMode("dark")
  }

  useEffect(() => {
    document.querySelector("html").classList.remove("dark", "light")
    document.querySelector("html").classList.add(themeMode)
  }, [themeMode])

  return (
    <ThemeProvider value={{ themeMode, lightTheme, darkTheme }}>
      <div className={`min-h-screen flex flex-col items-center justify-center gap-10 p-6 transition-colors duration-300 ${
        themeMode === "dark"
          ? "bg-gray-950"
          : "bg-gray-100"
      }`}>
        <h1 className={`text-3xl font-bold ${
          themeMode === "dark" ? "text-white" : "text-gray-900"
        }`}>
          Theme Switcher
        </h1>

        <Themebtn />
        <Card />
      </div>
    </ThemeProvider>
  )
}

export default App