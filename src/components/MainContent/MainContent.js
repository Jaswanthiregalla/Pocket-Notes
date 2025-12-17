import lockIcon from "../../assets/lock.png";
import notesimage from "../../assets/notesimage.png";
import "./MainContent.css";

function MainContent() {
  return (
    <div className="main-content">
      <img src={notesimage} alt="notesimage" />
      <div className="content-box">
        <h1>Pocket Notes</h1>
        <p>
          Send and receive messages without keeping your phone online.
          <br />
          Use Pocket Notes on up to 4 linked devices and 1 mobile phone
        </p>
      </div>
      <div className="encryption">
        <img src={lockIcon} alt="lock" />
        <span className="encrypted-text">end-to-end encrypted</span>
      </div>
    </div>
  );
}

export default MainContent;
