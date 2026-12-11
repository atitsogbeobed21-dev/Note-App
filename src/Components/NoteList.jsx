import NoteCard from "./NoteCard";

function NoteList({ notes, onDelete, onPin, onEdit, onSelectNote }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-6"> 
     
     {notes.map((note) => (
        <NoteCard 
        key={note.id} 
        note={note} 
        onDelete={onDelete}
         onPin={onPin}
         onEdit={onEdit}
         onSelectNote={onSelectNote}
         />
     ))}
    </div>
  );
}

export default NoteList;