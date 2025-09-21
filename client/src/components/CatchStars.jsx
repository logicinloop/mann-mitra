import React, { useState, useEffect } from 'react';
import './CatchStars.css';

export default function CatchStars() {
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState([
    { id: 1, x: Math.random() * 300, y: 0 },
    { id: 2, x: Math.random() * 300, y: -100 },
    { id: 3, x: Math.random() * 300, y: -200 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStars(prevStars =>
        prevStars.map(star => ({
          ...star,
          y: star.y + 5 > 300 ? 0 : star.y + 5, // reset when out of box
          x: star.y + 5 > 300 ? Math.random() * 300 : star.x
        }))
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const catchStar = (id) => {
    setScore(score + 1);
    setStars(prevStars =>
      prevStars.map(star =>
        star.id === id ? { ...star, y: 0, x: Math.random() * 300 } : star
      )
    );
  };

  return (
    <div className="catch-game-container">
      <h2 className="catch-title">✨ Catch the Stars ✨</h2>
      <div className="score-box">Score: {score}</div>
      <div className="catch-area">
        {stars.map(star => (
          <div
            key={star.id}
            className="falling-star"
            style={{ top: star.y, left: star.x }}
            onClick={() => catchStar(star.id)}
          >
            ⭐
          </div>
        ))}
      </div>
    </div>
  );
}
