import React, { useState, useEffect } from 'react';
import './EmojiMemory.css';

const EMOJIS = ['😀','😂','🥰','😎','🤩','😇','🤗','😺'];

export default function EmojiMemory() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    startGame();
  }, []);

  const startGame = () => {
    const deck = [...EMOJIS, ...EMOJIS]
      .map(value => ({ value, id: Math.random() }))
      .sort(() => Math.random() - 0.5);
    setCards(deck);
    setFlipped([]);
    setMatched([]);
  };

  const handleFlip = (index) => {
    if (flipped.includes(index) || matched.includes(cards[index].value)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first].value === cards[second].value) {
        setMatched([...matched, cards[first].value]);
        setTimeout(() => setFlipped([]), 500);
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  };

  const isWon = matched.length === EMOJIS.length;

  return (
    <div className="emoji-container">
      <h2 className="emoji-title">💖 Emoji Memory 💖</h2>
      <div className="emoji-grid">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`emoji-card ${flipped.includes(index) || matched.includes(card.value) ? 'flipped' : ''}`}
            onClick={() => handleFlip(index)}
          >
            {flipped.includes(index) || matched.includes(card.value) ? card.value : '❓'}
          </div>
        ))}
      </div>
      {isWon && <div className="win-message-emoji">🎉 You Matched All Emojis! 🎉</div>}
      <button className="restart-btn" onClick={startGame}>🔄 Play Again</button>
    </div>
  );
}
