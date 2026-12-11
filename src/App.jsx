 import Header from "./Components/Header";  
 import NoteForm from "./Components/NoteForm";
 import NoteList from "./Components/NoteList";
 import SearchBar from "./Components/SearchBar"; 
 import NoteContent from "./Components/NoteContext"; 
 import { getNotes, saveNotes } from "./Components/notesApi";
 import { useState, useEffect } from "react";
 
function App() {
  const [notes, setNotes] = useState(getNotes);
  const [editingNote, setEditingNote] = useState(null);
   const [searchTerm, setSearchTerm] = useState("");
   const [selectedNote, setSelectedNote] = useState(null);

   useEffect(() => {
  saveNotes(notes);
}, [notes]);


const selectNote = (note) => {
  setSelectedNote(note);
};
 
   const updateNote = (updatedNote) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === updatedNote.id ? updatedNote : note
      )
    );

    setEditingNote(null);
  };

  const editNote = (note) => {
  setEditingNote(note);
};

   // ADD NOTE
 function addNote(newNote) {
  setNotes((prevNotes) => [
    ...prevNotes,
    { ...newNote, pinned: false }
  ]);
}

  // DELETE NOTE
 function deleteNote(id) {
  setNotes((prevNotes) =>
    prevNotes.filter((note) => note.id !== id)
  );
}

  // PIN NOTE
  function pinNote(id) {
    setNotes(notes.map(note =>
      note.id === id
        ? { ...note, pinned: !note.pinned }
        : note
    ));
  }

   
    const filteredNotes = notes.filter((note) =>
  note.title.toLowerCase().includes(searchTerm.toLowerCase())
);
  
  const sortedNotes = [...filteredNotes].sort(
    (a,b) => b.id  -   a.id
  );
  

  return (
    <div className="min-h-screen bg-gray-100">
<Header />  
<div className="w-full max-w-md mx-auto mt-4">
   <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      </div>
 
<NoteForm 
key={editingNote ? editingNote.id : "new"}
onAddNote={addNote}
editingNote={editingNote}
onUpdateNote={updateNote}
/>

<NoteList
notes={sortedNotes}
onDelete={deleteNote}
onPin={pinNote}
onEdit={editNote}
onSelectNote={selectNote}
/>

<NoteContent selectedNote={selectedNote} />
     
    </div>
  )
}

export default App;
