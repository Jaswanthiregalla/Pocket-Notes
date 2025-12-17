import "./MessageInput.css";
import sendImage from "../../assets/sendImage.png";

function MessageInput({ value, onChange, onSend }) {
  const isDisabled = value.trim().length === 0;

  return (
    <div className="message-input-wrapper">
      <div className="message-input">
        <textarea
          className="message-textarea"
          placeholder="Enter your text here........"
          value={value}
          onChange={onChange}
          rows={4}
        />

        <button
          className={`send-btn ${isDisabled ? "disabled" : "enabled"}`}
          disabled={isDisabled}
          onClick={onSend}
        >
          <img src={sendImage} alt="send" />
        </button>
      </div>
    </div>
  );
}

export default MessageInput;
