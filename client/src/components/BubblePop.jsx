import React, { useEffect, useState } from "react";
import "./BubblePop.css";   // ✅ correct name

const BubblePop = () => {
  const [score, setScore] = useState(0);
  const [bubbles, setBubbles] = useState([]);

  // Function to create a bubble
  const createBubble = () => {
    const id = Date.now();
    const left = Math.random() * 90; // random x position
    setBubbles((prev) => [...prev, { id, left }]);

    // remove bubble after 6s if not popped
    setTimeout(() => {
      setBubbles((prev) => prev.filter((bubble) => bubble.id !== id));
    }, 6000);
  };

  // Generate bubbles automatically
  useEffect(() => {
    const interval = setInterval(createBubble, 1200); // spawn rate
    return () => clearInterval(interval);
  }, []);

  const popBubble = (id) => {
    setScore(score + 1);
    setBubbles((prev) => prev.filter((bubble) => bubble.id !== id));
  };

  return (
    <div className="bubble-game">
      <h1 className="bubble-title">💙 Bubble Pop 💙</h1>
      <h2 className="bubble-score">Score: {score}</h2>

      <div className="bubble-container">
        {bubbles.map((bubble) => (
          <div
            key={bubble.id}
            className="bubble"
            style={{ left: `${bubble.left}%` }}
            onClick={() => popBubble(bubble.id)}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default BubblePop;
