const NaviBtns = ({index,setIndex}) => {
    const handlePrev = () => {
        if (index > 1) {
          setIndex(index - 1)
        }
      }
      const handleNext = () => {
    
        setIndex(index + 1)
    
      }
    return (
        <div className="flex justify-center items-center gap-4 mt-8">
            <button onClick={handlePrev}
            disabled={index===1}
                className="bg-violet-600 hover:bg-violet-700 text-white active:scale-95 font-semibold px-6 py-2 rounded-lg shadow-md transition duration-300 disabled:bg-gray-400"
            >
                
                ← Prev
            </button>

            <h2 className="text-md font-bold text-violet-700 bg-violet-100 px-4 py-2 rounded-lg shadow-sm text-center">
                {`Page No : ${index}`}
            </h2>

            <button onClick={handleNext}
                className="bg-violet-600 hover:bg-violet-700 text-white active:scale-95 font-semibold px-6 py-2 rounded-lg shadow-md transition duration-300 disabled:bg-gray-400"
            >
                Next →
            </button>
        </div>
    )
}

export default NaviBtns
