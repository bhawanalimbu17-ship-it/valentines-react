import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState(
    "Will you be my Valentine? 💖"
  );
  const [noStyle, setNoStyle] = useState({});

  const moveNoButton = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    setNoStyle({
      transform: `translate(${x}px, ${y}px)`
    });
  };

  const sayYes = () => {
    setMessage("Yayyy! 🥰 You made my Valentine special 💕");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Hey 💘</h1>
        <p>{message}</p>

        <div className="buttons">
          <button className="yes" onClick={sayYes}>
            Yes 💖
          </button>

          <button
            className="no"
            style={noStyle}
            onMouseEnter={moveNoButton}
          >
            No 😅
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;