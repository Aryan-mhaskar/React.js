import { Sidebar } from "./components/aside";
import { Navbar } from "./components/Navbar";
import NoteForm from "./components/NoteForm";
import { useState } from "react";
import { useEffect } from "react";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  // Save notes whenever they change
  useEffect(() => { 
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function addNote(newNote) {
    setNotes(prev => [...prev, newNote]);
    setShowForm(false);
  }

  return (

    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar
        onNewNote={() => setShowForm(true)}
      />

      <main className="flex-1 p-8">
        <Navbar />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm"
            >
              <span className="bg-amber-100 text-sm text-violet-600">
                {note.category}
              </span>

              <h3 className="text-xl font-semibold mt-3">
                {note.title}
              </h3>

              <p className="text-gray-500 mt-2">
                {note.description}
              </p>

              <p className="text-xs text-gray-400 mt-4">
                {note.date}
              </p>
              
            </div>
          ))}
        </div>
      </main>

      {showForm && (
        <NoteForm
          onClose={() => setShowForm(false)}
          onSave={addNote}
        />
      )}
    </div>
  );
}

export default App;
