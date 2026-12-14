import useTheme from '../contexts/Theme'

function Card() {
  const { themeMode } = useTheme()

  return (
    <div className={`w-full max-w-sm rounded-2xl p-6 shadow-xl border transition-all duration-300 ${
      themeMode === "dark"
        ? "bg-gray-800 border-gray-700 text-white"
        : "bg-white border-gray-200 text-gray-900"
    }`}>
      <div className="h-40 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-5">
        <span className="text-6xl">🚀</span>
      </div>

      <h2 className="text-2xl font-bold mb-3">
        React Context API
      </h2>

      <p className={`mb-5 leading-relaxed ${
        themeMode === "dark" ? "text-gray-300" : "text-gray-600"
      }`}>
        Switch between light and dark themes using React Context API.
        The selected theme updates the entire card.
      </p>

      <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200">
        Explore More
      </button>
    </div>
  )
}

export default Card