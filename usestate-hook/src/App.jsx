import { useState } from "react"

function App() {
  const [count, setcount] = useState(0)
 
  const [isVisible, setIsVisible] = useState(true);

  function increase() {
    setcount(prev=>prev+1)
  }
  function decrease() {
    setcount(prev=>prev-1)
  }
  function reset() {
    setcount(0)
  }
  return (
    <div className="min-h-screen bg-slate-950 flex items-center p-5">

      <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <h2>{name}</h2>
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white">
            Counter App
          </h1>
          <p className="text-slate-400 mt-2">
            Track your count
          </p>
        </div>

        {/* Counter Display */}
        <div className="bg-slate-800 rounded-2xl py-10 mb-6 text-center">
          <p className="text-sm text-slate-400 mb-3 uppercase tracking-widest">
            Current Count
          </p>

          <h2 className="text-7xl font-bold text-violet-400">
            {count}
          </h2>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-4">

          <button onClick={decrease} className="bg-rose-500 hover:bg-rose-600 active:scale-95 transition text-white py-4 rounded-xl font-semibold">
            − Decrease
          </button>

          <button onClick={increase} className="bg-violet-600 hover:bg-violet-700 active:scale-95 transition text-white py-4 rounded-xl font-semibold">
            + Increase
          </button>



          {/* Reset Button */}
          <button onClick={reset} className="w-full mt-4 bg-slate-800 hover:bg-slate-700 active:scale-95 transition text-slate-300 py-3 rounded-xl font-medium">
            Reset
          </button>

          {/* Footer */}
          <p className="text-center text-xs text-slate-500 mt-6">
            Built with React & Tailwind CSS
          </p>

          <button className='bg-amber-100' onClick={() => setIsVisible(!isVisible)}>
            Toggle
          </button>

          {isVisible && <p className='bg-amber-50'>Hello React!</p>}
        </div>
      </div>
    </div>
  )
}

export default App