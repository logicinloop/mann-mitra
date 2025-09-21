import React, { useState, useEffect } from 'react';
import './ColorMatch.css';

const colors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];

export default function ColorMatch() {
  const [textColor, setTextColor] = useState('');
  const [word, setWord] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    generateNewWord();
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) clearInterval(timer);
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const generateNewWord = () => {
    const newWord = colors[Math.floor(Math.random() * colors.length)];
    let newColor;
    do {
      newColor = colors[Math.floor(Math.random() * colors.length)];
    } while (newColor === newWord);

    setWord(newWord);
    setTextColor(newColor);
  };

  const handleClick = (color) => {
    if (color === textColor) setScore(score + 1);
    generateNewWord();
  };

  return (
    <div className="colormatch-container">
      <h2 className="colormatch-title">🎨 Color Match 🎨</h2>
      <div className="score-box">Score: {score}</div>
      <div className="timer-box">Time Left: {timeLeft}s</div>
      <div className="color-word" style={{ color: textColor }}>{word.toUpperCase()}</div>
      <div className="color-buttons">
        {colors.map(color => (
          <button 
            key={color} 
            className="color-btn" 
            style={{ backgroundColor: color }}
            onClick={() => handleClick(color)}
          />
        ))}
      </div>
    </div>
  );
}
