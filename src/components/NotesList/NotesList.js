import "./NotesList.css";

const getInitials = (name) => {
  const words = name.trim().split(" ").filter(Boolean);
  if (words.length === 1) return words[0][0].toUpperCase();
  return words[0][0].toUpperCase() + words[1][0].toUpperCase();
};

function NotesList({ notes, onGroupSelect }) {
  return (
    <div className="notes-list">
      {notes.map((note) => (
        <div
          key={note.id}
          className="note-item"
          onClick={() => onGroupSelect(note)}
        >
          <div className="note-avatar" style={{ backgroundColor: note.color }}>
            {getInitials(note.name)}
          </div>
          <span>{note.name}</span>
        </div>
      ))}
    </div>
  );
}

export default NotesList;
