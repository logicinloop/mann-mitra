import React, { useState } from "react";
import "./Journal.css";

function Journal({ goBack }) {
  const [mood, setMood] = useState("");
  const [entry, setEntry] = useState("");
  const [entries, setEntries] = useState([]);
  const [showMoodPicker, setShowMoodPicker] = useState(true);

  const moods = [
    { label: "Happy", emoji: "😄" },
    { label: "Sad", emoji: "😢" },
    { label: "Angry", emoji: "😡" },
    { label: "Excited", emoji: "🤩" },
    { label: "Calm", emoji: "😌" },
  ];

  const handleAddEntry = () => {
    if (!entry.trim() || !mood) return;
    setEntries([{ mood, text: entry, timestamp: new Date() }, ...entries]);
    setEntry("");
    setMood("");
    setShowMoodPicker(true);
  };

  const handleDeleteEntry = (index) => {
    const newEntries = [...entries];
    newEntries.splice(index, 1);
    setEntries(newEntries);
  };

  return (
    <div className="journal-container">
      <h2>📝 Mood Journal</h2>

      {showMoodPicker && (
        <div className="mood-picker">
          <p>Select your current mood:</p>
          <div className="mood-options">
            {moods.map((m) => (
              <button
                key={m.label}
                className="mood-btn"
                onClick={() => {
                  setMood(m.emoji);
                  setShowMoodPicker(false);
                }}
              >
                {m.emoji} {m.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {!showMoodPicker && (
        <div className="journal-input">
          <p>Current mood: {mood}</p>
          <textarea
            value={entry}
            onChange={(e) => setEntry(e.target.value)}
            placeholder="Write your thoughts..."
          />
          <button className="add-entry-btn" onClick={handleAddEntry}>
            Save Entry
          </button>
        </div>
      )}

      <div className="entries-list">
        {entries.length === 0 && <p>No entries yet.</p>}
        {entries.map((e, index) => (
          <div key={index} className="entry-card">
            <div className="entry-header">
              <span className="entry-mood">{e.mood}</span>
              <span className="entry-time">
                {e.timestamp.toLocaleString()}
              </span>
            </div>
            <p className="entry-text">{e.text}</p>
            <button
              className="delete-entry-btn"
              onClick={() => handleDeleteEntry(index)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <button className="back-btn" onClick={goBack}>
        Back
      </button>
    </div>
  );
}

export default Journal;
