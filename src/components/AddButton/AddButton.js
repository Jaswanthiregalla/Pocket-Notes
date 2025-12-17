import "./AddButton.css";

function AddButton({ onClick }) {
  return (
    <button className="add-btn" onClick={onClick}>
      +
    </button>
  );
}

export default AddButton;
