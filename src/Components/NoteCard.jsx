 

function NoteCard({ note, onDelete, onPin, onEdit, onSelectNote }) {


  return (
    <div
    onClick={() => onSelectNote(note)}
    className="bg-white p-5 rounded-xl shadow-md"> 
     <h2 className="text-xl font-bold text-gray-800">
        {note.title}
     </h2>
    <p className="text-gray-600 mt-2">
    {note.content}
     </p>
     <div className="flex gap-2 mt-5">
     <button 
     onClick={() => onPin(note.id)}
     className="bg-blue-500 text-white hover:bg-blue-600 px-3 py-2 rounded-lg font-semibold transition ">
        {note.pinned ? "Unpin" : "Pin"}
     </button>

     <button
  onClick={() => onEdit(note)}
  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg transition"
>
  Edit
</button>

     <button
     onClick={(e) =>  {
        e.stopPropagation();
        onDelete(note.id)}
        }
     className="bg-red-500 text-white hover:bg-red-600 px-3 py-2 rounded-lg font-semibold transition">
         Delete 
     </button>


     </div>

    </div>
  )
}

export default NoteCard