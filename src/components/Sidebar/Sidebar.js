import NotesList from "../NotesList/NotesList";
import AddButton from "../AddButton/AddButton";
import "./Sidebar.css";

function Sidebar({ groups, onGroupSelect, onAddClick }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1>Pocket Notes</h1>
      </div>

      <NotesList notes={groups} onGroupSelect={onGroupSelect} />
      <AddButton onClick={onAddClick} />
    </div>
  );
}

export default Sidebar;
