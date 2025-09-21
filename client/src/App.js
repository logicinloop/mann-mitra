import React, { useState } from "react";
import LandingPage from "./components/LandingPage";
import ChatBot from "./components/ChatBot";
import Games from "./components/Games";
import BubblePop from "./components/BubblePop";
import CatchStars from "./components/CatchStars";
import ColorMatch from "./components/ColorMatch";
import EmojiMemory from "./components/EmojiMemory";
import PuzzleSlider from "./components/PuzzleSlider";
import Journal from "./components/Journal";
import Helplines from "./components/Helplines";

function App() {
  const [currentPage, setCurrentPage] = useState("landing");
  const [currentGame, setCurrentGame] = useState(null); // for games

  const renderPage = () => {
    switch (currentPage) {
      case "chatbot":
        return <ChatBot goBack={() => setCurrentPage("landing")} />;
      case "games":
        if (!currentGame) {
          // Show the game selection menu
          return (
            <Games
              onSelectGame={(gameName) => setCurrentGame(gameName)}
              goBack={() => setCurrentPage("landing")}
            />
          );
        } else {
          // Show the selected game
          return (
            <div>
              {currentGame === "BubblePop" && <BubblePop />}
              {currentGame === "CatchStars" && <CatchStars />}
              {currentGame === "ColorMatch" && <ColorMatch />}
              {currentGame === "EmojiMemory" && <EmojiMemory />}
              {currentGame === "PuzzleSlider" && <PuzzleSlider />}

              {/* Back button to game selection */}
              <div style={{ textAlign: "center", marginTop: "20px" }}>
                <button
                  onClick={() => setCurrentGame(null)}
                  style={{
                    padding: "10px 20px",
                    backgroundColor: "#4a90e2",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Back to Games Menu
                </button>
              </div>
            </div>
          );
        }

      case "journal":
        return <Journal goBack={() => setCurrentPage("landing")} />;
      case "helplines":
        return <Helplines goBack={() => setCurrentPage("landing")} />;
      default:
        return <LandingPage navigate={setCurrentPage} />;
    }
  };

  return <div>{renderPage()}</div>;
}

export default App;
