import React from "react";
import bubbleImg from "../images/bubble.PNG";
import starsImg from "../images/star.png";
import colorImg from "../images/color.png";
import emojiImg from "../images/emoji.png";
import puzzleImg from "../images/puzzle.png";

import "./Games.css";

function Games({ onSelectGame, goBack }) {
  const gamesList = [
    { name: "BubblePop", img: bubbleImg, desc: "Pop bubbles for fun!" },
    { name: "CatchStars", img: starsImg, desc: "Catch falling stars!" },
    { name: "ColorMatch", img: colorImg, desc: "Match colors quickly!" },
    { name: "EmojiMemory", img: emojiImg, desc: "Test your memory!" },
    { name: "PuzzleSlider", img: puzzleImg, desc: "Solve the sliding puzzle!" },
  ];

  return (
    <div className="games-container">
      <h2>🎮 Games</h2>
      <div className="games-row">
        {gamesList.map((game) => (
          <div
            key={game.name}
            className="game-card"
            onClick={() => onSelectGame(game.name)}
          >
            <img src={game.img} alt={game.name} className="game-image" />
            <h3>{game.name}</h3>
            <p>{game.desc}</p>
          </div>
        ))}
      </div>
      <button className="back-btn" onClick={goBack}>
        Back
      </button>
    </div>
  );
}

export default Games;
