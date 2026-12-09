import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme
          ? "bg-gray-900 text-white"
          : "bg-white text-black"
      }`}
    >
      <h1 className="text-3xl font-bold p-5">
        {theme ? "Dark Mode" : "Light Mode"}
      </h1>

      <button
        onClick={() => setTheme(!theme)}
        className="bg-emerald-400 text-black px-4 py-2 rounded-md"
      >
        {theme ? "Enable Light Mode" : "Enable Dark Mode"}
      </button>
    </div>
  );
};

export default Navbar;