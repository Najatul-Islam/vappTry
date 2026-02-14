import { useState, useRef } from "react";
import './App.css'

function App() {
  const [yesClicked, setYesClicked] = useState(false);
  const [name, setName] = useState("");
  
  const [noPosition, setNoPosition] = useState({
    top: "65%",
    left: "55%",
  });


  // Move No button randomly 😆
  const moveNoButton = () => {
    const randomTop = Math.floor(Math.random() * 70) + "%";
    const randomLeft = Math.floor(Math.random() * 70) + "%";

    setNoPosition({
      top: randomTop,
      left: randomLeft,
    });
  };
  // Share Link 🔗
  const shareCard = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("🔗 Link Copied! Now send it to your Valentine 💘");
  };
  return (
    <>
      <div className="main">
      <div className="hearts">
        <span>💖</span>
        <span>💘</span>
        <span>❤️</span>
        <span>💕</span>
        <span>💗</span>
      </div>
      </div>
      {!yesClicked ? (
        <div className="card">
          <h1>💌 Will you be my Valentine?</h1>

          <p className="subtitle">
            Enter your name & accept the love 😭💖
          </p>

          <input
            className="input"
            placeholder="Your Name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {/* Buttons */}
          <div className="btn-area">
            <button className="yes" onClick={() => setYesClicked(true)}>
              Yes 💘
            </button>

            <button
              className="no"
              style={{
                top: noPosition.top,
                left: noPosition.left,
                position: "absolute",
              }}
              onMouseEnter={moveNoButton}
            >
              No 😢
            </button>
          </div>

          {/* Extra Features */}
          <div className="extra">
            <button className="share" onClick={shareCard}>
              🔗 Share Card
            </button>
          </div>
        </div>
      ) : (
        <div className="card success">
          <h1>YAYYYYY 😭💖</h1>

          <h2>
            {name ? name : "My Love"}, you are my Valentine 💘🌹
          </h2>

          <p>Sending hugs, kisses & chocolates 🍫💕</p>

          <button className="share" onClick={shareCard}>
            🔗 Share This Valentine Card
          </button>
        </div>
      )}
    </>
  )
}

export default App
