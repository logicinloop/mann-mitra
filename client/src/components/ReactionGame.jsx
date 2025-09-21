import React, { useState, useEffect } from 'react';
import './ReactionGame.css';

export default function ReactionGame() {
  const [active, setActive] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    let timer;
    if (active && !clicked) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 0.1);
      }, 100);
    }
    if (timeLeft <= 0 && active) {
      setActive(false);
      setClicked(false);
      setTimeLeft(5);
    }
    return () => clearInterval(timer);
  }, [active, clicked, timeLeft]);

  const handleStart = () => {
    setActive(true);
    setClicked(false);
    setTimeLeft(5);
  };

  const handleClick = () => {
    if (active && !clicked) {
      setScore(score + 1);
      setClicked(true);
    }
  };

  return (
    <div className="reaction-container">
      <h2 className="reaction-title">⚡ Reaction Speed ⚡</h2>
      <div className="score-box">Score: {score}</div>
      <button 
        className={`reaction-button ${active ? 'active' : ''}`} 
        onClick={active ? handleClick : handleStart}
      >
        {active ? 'Click me!' : 'Start'}
      </button>
      {active && (
        <div className="timer-bar">
          <div className="timer-fill" style={{ width: `${(timeLeft / 5) * 100}%` }}></div>
        </div>
      )}
    </div>
  );
}
