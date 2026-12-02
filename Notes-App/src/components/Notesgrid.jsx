export function Notesgrid() {
    return (
        <section className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' >

            {/* Note 1 */}
            < div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition" >
                <div className="flex justify-between mb-6">
                    <span className="bg-violet-100 text-violet-700 text-xs px-3 py-1 rounded-full">
                        Personal
                    </span>
                    <span>⭐</span>
                </div>

                <h3 className="text-xl font-semibold mb-3">
                    Daily Goals
                </h3>

                <p className="text-gray-500 text-sm leading-6 mb-6">
                    Complete React practice, revise JavaScript
                    concepts and work on my projects.
                </p>

                <p className="text-xs text-gray-400">
                    December 2, 2026
                </p>
            </div >

            {/* Note 2 */}
            < div className="bg-yellow-50 p-6 rounded-xl shadow-sm hover:shadow-md transition" >
                <div className="flex justify-between mb-6">
                    <span className="bg-yellow-100 text-yellow-700 text-xs px-3 py-1 rounded-full">
                        Work
                    </span>
                    <span>⭐</span>
                </div>

                <h3 className="text-xl font-semibold mb-3">
                    Project Ideas
                </h3>

                <p className="text-gray-600 text-sm leading-6 mb-6">
                    Build a Notes App, Todo App and Expense
                    Tracker using React.
                </p>

                <p className="text-xs text-gray-400">
                    December 1, 2026
                </p>
            </div >

            {/* Note 3 */}
            < div className="bg-pink-50 p-6 rounded-xl shadow-sm hover:shadow-md transition" >
                <div className="flex justify-between mb-6">
                    <span className="bg-pink-100 text-pink-700 text-xs px-3 py-1 rounded-full">
                        Study
                    </span>
                    <span>⭐</span>
                </div>

                <h3 className="text-xl font-semibold mb-3">
                    React Concepts
                </h3>

                <p className="text-gray-600 text-sm leading-6 mb-6">
                    Learn useState, useEffect, props,
                    components and form handling.
                </p>

                <p className="text-xs text-gray-400">
                    November 30, 2026
                </p>
            </div >

        </section >
    )
}