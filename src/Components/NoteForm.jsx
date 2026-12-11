 import { useState,  } from "react";

function NoteForm({ onAddNote, editingNote, onUpdateNote }) {

  const [title, setTitle] = useState(editingNote?.title || "");
  const [content, setContent] = useState(editingNote?.content || "");

 

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please fill all fields");
      return;
    }

    if (editingNote) {
      onUpdateNote({
        ...editingNote,
        title,
        content,
      });
    } else {
      onAddNote({
        id: Date.now(),
        title: title,
        content: content,
      });
    }

    setTitle("");
    setContent("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md max-w-xl mx-auto mt-8"
    >

      <input
        type="text"
        placeholder="Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <textarea
        placeholder="Note content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full border p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-indigo-500"
        rows="5"
      />

      <button
        type="submit"
        className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
      >
        {editingNote ? "Update Note" : "Add Note"}
      </button>

    </form>
  );
}

export default NoteForm;
