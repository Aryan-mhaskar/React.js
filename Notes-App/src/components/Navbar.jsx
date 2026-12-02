{/* Header */ }
export function Navbar() {
    return(
    <header className="flex justify-between items-center mb-10">
        <div>
            <h1 className="text-3xl font-bold text-gray-800">
                My Notes
            </h1>
            <p className="text-gray-500 mt-2">
                Capture your thoughts and ideas.
            </p>
        </div>

        <input
            type="text"
            placeholder="🔍 Search notes..."
            className="w-72 px-4 py-3 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-violet-400"
        />
    </header>
    )
}
