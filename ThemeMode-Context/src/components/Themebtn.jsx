import useTheme from '../contexts/Theme'

const Themebtn = () => {
  const { themeMode, lightTheme, darkTheme } = useTheme()

  const handlebtn = (e) => {
    const darkmodestatus = e.currentTarget.checked

    if (darkmodestatus) {
      darkTheme()
    } else {
      lightTheme()
    }
  }

  return (
    <div className="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
      <span className="text-gray-700 dark:text-gray-200 font-medium">
        ☀️ Light
      </span>

      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          className="sr-only peer"
          onChange={handlebtn}
          checked={themeMode === "dark"}
        />

        <div className="w-14 h-7 bg-gray-300 rounded-full peer-checked:bg-indigo-600 transition-colors duration-300 after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-transform after:duration-300 peer-checked:after:translate-x-7">
        </div>
      </label>

      <span className="text-gray-700 dark:text-gray-200 font-medium">
        🌙 Dark
      </span>
    </div>
  )
}

export default Themebtn