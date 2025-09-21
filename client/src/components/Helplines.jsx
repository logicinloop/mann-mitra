import React from "react";
import "./Helplines.css";

function Helplines({ goBack }) {
  const helplines = [
    {
      name: "National Mental Health Helpline",
      number: "1800-123-456",
      desc: "Available 24/7. Talk to trained counselors about your mental wellbeing.",
    },
    {
      name: "Youth Support Line",
      number: "1800-987-654",
      desc: "For teenagers and young adults seeking emotional support.",
    },
    {
      name: "Anxiety & Stress Help",
      number: "1800-555-999",
      desc: "Immediate support for stress, anxiety, or panic attacks.",
    },
    {
      name: "Suicide Prevention Hotline",
      number: "1800-100-200",
      desc: "Confidential support for anyone in crisis.",
    },
  ];

  return (
    <div className="helplines-container">
      <div className="helplines-header">
        <h1>💙 Helplines & Support</h1>
        <button className="back-btn" onClick={goBack}>
          ← Back
        </button>
      </div>

      <p className="helplines-intro">
        Remember, you are never alone. There is always someone to talk to. Here are some trusted helplines you can reach out to anytime:
      </p>

      <div className="helplines-list">
        {helplines.map((line, idx) => (
          <div key={idx} className="helpline-card">
            <h3>{line.name}</h3>
            <p className="number">📞 {line.number}</p>
            <p className="desc">{line.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Helplines;
