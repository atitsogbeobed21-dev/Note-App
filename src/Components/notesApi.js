const STORAGE_KEY = "my-notes";

export const getNotes = () => {
const savedNotes = localStorage.getItem(STORAGE_KEY)

return savedNotes ? JSON.parse(savedNotes) : [];
}

export const saveNotes = (notes) => {
    localStorage.getItem(STORAGE_KEY, JSON.stringify(notes));
}