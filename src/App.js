import { useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import MainContent from "./components/MainContent/MainContent";
import NotesPage from "./components/NotesPage/NotesPage";
import CreateGroupModal from "./components/CreateGroupModal/CreateGroupModal";
import "./App.css";

const initialGroups = [
  { id: 1, name: "My Notes", color: "#2F6CE5" },
  { id: 2, name: "My personal grp", color: "#A084DC" },
  { id: 3, name: "Javascript grp", color: "#F4B6B2" },
  { id: 4, name: "HTML grp", color: "#7BDFF2" },
  { id: 5, name: "CSS Notes", color: "#F2A07B" },
  { id: 6, name: "SQL Notes", color: "#6C8FF5" },
  { id: 7, name: "Python Notes", color: "#E879F9" },
];

function App() {
  const [groups, setGroups] = useState(initialGroups);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleCreateGroup = (group) => {
    setGroups([...groups, { ...group, id: Date.now() }]);
  };

  return (
    <div className="app-container">
      <Sidebar
        groups={groups}
        onGroupSelect={setSelectedGroup}
        onAddClick={() => setShowModal(true)}
      />

      <div className="main-area">
        {selectedGroup ? <NotesPage group={selectedGroup} /> : <MainContent />}
      </div>

      {showModal && (
        <CreateGroupModal
          onClose={() => setShowModal(false)}
          onCreate={(group) => {
            handleCreateGroup(group);
            setShowModal(false);
          }}
        />
      )}
    </div>
  );
}

export default App;
