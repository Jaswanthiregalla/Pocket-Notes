import "./CreateGroupModal.css";
import { useState } from "react";

function CreateGroupModal({ onClose, onCreate }) {
  const [name, setName] = useState("");
  const [color, setColor] = useState("");

  const colors = ["#f06292", "#9575cd", "#4fc3f7", "#81c784"];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Create New group</h3>

        <div className="group-name">
          <label>Group Name</label>
          <input
            placeholder="Enter group name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="color-picker">
          <label>Choose colour</label>
          <div className="colors">
            {colors.map((c) => (
              <span
                key={c}
                className={`color-dot ${color === c ? "active" : ""}`}
                style={{ backgroundColor: c }}
                onClick={() => setColor(c)}
              />
            ))}
          </div>
        </div>

        <button
          className="create-btn"
          disabled={!name || !color}
          onClick={() => onCreate({ name, color })}
        >
          Create
        </button>
      </div>
    </div>
  );
}

export default CreateGroupModal;
