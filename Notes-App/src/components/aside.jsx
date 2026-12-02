{/* Sidebar */ }
export function Sidebar({onNewNote}) {
    return (
        <aside className="w-64 bg-white border-r p-6 flex flex-col">
            <h2 className="text-2xl font-bold text-violet-600 mb-10">
                MyNotes.
            </h2>

            <button onClick={onNewNote} className="bg-violet-600 text-white py-3 rounded-lg hover:bg-violet-700 transition mb-8">
                + New Note
            </button>

            <nav className="space-y-3">
                <div className="bg-violet-100 text-violet-700 p-3 rounded-lg font-medium cursor-pointer">
                    📋 All Notes
                </div>

                <div className="p-3 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
                    ⭐ Favorites
                </div>

                <div className="p-3 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
                    🗑️ Trash
                </div>
            </nav>

            <div className="mt-auto text-gray-600 p-3 cursor-pointer">
                ⚙️ Settings
            </div>
        </aside>

    )
}
