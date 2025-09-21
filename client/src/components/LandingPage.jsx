import React from "react";
import "./LandingPage.css";

function LandingPage({ navigate }) {
  return (
    <div className="landing-container">
      <h1 className="landing-title">💙 Welcome to Mann Mitra 💙</h1>

      <div className="landing-grid">
        {/* Row 1 */}
        <div className="landing-card" onClick={() => navigate("chatbot")}>
          💬
          <h2>ChatBot</h2>
          <p>Talk to your AI friend anytime.</p>
        </div>

        <div className="landing-card" onClick={() => navigate("games")}>
          🎮
          <h2>Games</h2>
          <p>Play fun and mood-boosting games!</p>
        </div>

        <div className="landing-card" onClick={() => navigate("journal")}>
          📔
          <h2>Journal</h2>
          <p>Write down your thoughts and moods.</p>
        </div>

        {/* Row 2 */}
        <div className="landing-card empty-card"></div>

        <div className="landing-card" onClick={() => navigate("helplines")}>
          ☎️
          <h2>Helplines</h2>
          <p>Reach out to trusted support lines.</p>
        </div>

        <div className="landing-card empty-card"></div>
      </div>
    </div>
  );
}

export default LandingPage;
