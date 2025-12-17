import { useState, useEffect } from "react";
import MessageInput from "../MessageInput/MessageInput";
import "./NotesPage.css";

const getInitials = (name) => {
  const words = name.trim().split(" ").filter(Boolean);
  if (words.length === 1) return words[0][0].toUpperCase();
  return words[0][0].toUpperCase() + words[1][0].toUpperCase();
};

function NotesPage({ group }) {
  const [message, setMessage] = useState("");
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    setNotes([]);
  }, [group]);

  const handleSend = () => {
    if (!message.trim()) return;

    const now = new Date();

    const newNote = {
      id: Date.now(),
      text: message,
      date: now.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      time: now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setNotes((prev) => [newNote, ...prev]);
    setMessage("");
  };

  return (
    <div className="notes-page">
      <div
        className="notes-header"
        style={{ background: "#001f8b", color: "white" }}
      >
        <div
          className="group-avatar"
          style={{ backgroundColor: group?.color || "#001f8b" }}
        >
          {group ? getInitials(group.name) : "G"}
        </div>
        <h2 className="group-title">{group ? group.name : "Notes"}</h2>
      </div>

      <div className="notes-content">
        {notes.map((note) => (
          <div className="note-card" key={note.id}>
            <p className="note-text">{note.text}</p>
            <div className="note-footer">
              <span>{note.date}</span>
              <span>•</span>
              <span>{note.time}</span>
            </div>
          </div>
        ))}
      </div>

      <MessageInput
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onSend={handleSend}
      />
    </div>
  );
}

export default NotesPage;
