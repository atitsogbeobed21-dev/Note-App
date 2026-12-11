
function NoteContent({ selectedNote }) {
  if (!selectedNote) {
    return (
      <div className="text-center p-6 text-gray-500">
        Select a note to view its content.
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4">
        {selectedNote.title}
      </h2>

      <p className="text-gray-600 whitespace-pre-wrap">
        {selectedNote.content}
      </p>
    </div>
  );
}

export default NoteContent;
