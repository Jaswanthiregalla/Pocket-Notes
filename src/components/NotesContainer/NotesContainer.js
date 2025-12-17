import { useState } from "react";
import MessageInput from "./MessageInput";
import "./NotesContainer.css";

function NotesContainer() {
  const [message, setMessage] = useState("");
  const [notes, setNotes] = useState([
    {
      text: "Another productive way to use this tool to begin a daily writing routine.",
      date: "9 Mar 2023",
      time: "10:10 AM",
    },
  ]);

  const handleSend = () => {
    if (message.trim().length === 0) return;

    const now = new Date();

    const newNote = {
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

    setNotes((prevNotes) => [newNote, ...prevNotes]);

    setMessage("");
  };

  return (
    <div className="notes-page">
      <div className="notes-list">
        {notes.map((note, index) => (
          <div className="note-card" key={index}>
            <p className="note-text">{note.text}</p>
            <div className="note-footer">
              <span>{note.date}</span>
              <span>•</span>
              <span>{note.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <MessageInput
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onSend={handleSend}
      />
    </div>
  );
}

export default NotesContainer;
