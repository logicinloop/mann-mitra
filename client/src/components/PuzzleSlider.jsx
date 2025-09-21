import React, { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import './PuzzleSlider.css';

const GRID_SIZE = 3;

export default function PuzzleSlider() {
  const [tiles, setTiles] = useState([]);
  const [won, setWon] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 400, height: 400 });

  useEffect(() => {
    startGame();
    const handleResize = () => setWindowSize({ width: 400, height: 400 });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const startGame = () => {
    let initial = [...Array(GRID_SIZE * GRID_SIZE).keys()];
    initial = shuffle(initial);
    setTiles(initial);
    setWon(false);
  };

  const shuffle = (array) => {
    let a = [...array];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const handleTileClick = (index) => {
    if (won) return;
    const emptyIndex = tiles.indexOf(0);
    const validMoves = [index - 1, index + 1, index - GRID_SIZE, index + GRID_SIZE];
    if (validMoves.includes(emptyIndex)) {
      let newTiles = [...tiles];
      [newTiles[index], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[index]];
      setTiles(newTiles);
      if (isSolved(newTiles)) setWon(true);
    }
  };

  const isSolved = (array) => {
    for (let i = 0; i < array.length - 1; i++) {
      if (array[i] !== i + 1) return false;
    }
    return array[array.length - 1] === 0;
  };

  return (
    <div className="puzzle-container">
      <h2 className="puzzle-title">🧩 Puzzle Slider 🧩</h2>
      <div className="puzzle-grid">
        {tiles.map((tile, index) => (
          <div
            key={index}
            className={`puzzle-tile ${tile === 0 ? 'empty' : ''}`}
            onClick={() => handleTileClick(index)}
          >
            {tile !== 0 ? tile : ''}
          </div>
        ))}
      </div>

      {won && (
        <div className="confetti-wrapper">
          <Confetti width={windowSize.width} height={windowSize.height} numberOfPieces={150} recycle={false}/>
          <div className="win-message">
            <h3>🎉 You Solved the Puzzle! 🎉</h3>
            <button className="restart-btn" onClick={startGame}>🔄 Play Again</button>
          </div>
        </div>
      )}
    </div>
  );
}
