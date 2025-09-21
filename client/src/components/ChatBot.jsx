// ChatBot.jsx
import React, { useState, useRef, useEffect } from "react";
import "./ChatBot.css"; // We'll style it nicely

function ChatBot({ goBack }) {
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your AI friend 🤖. How are you feeling today?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Pre-defined responses
  const botResponses = {
    hello: "Hello! How's your day going? 😊",
    hi: "Hi there! 💙",
    "how are you": "I'm just code, but thanks for asking! How about you?",
    happy: "Yay! 😄 Keep smiling!",
    sad: "Aww... 😔 I'm here for you.",
    angry: "Take a deep breath 😌. Let's calm down together.",
    help: "Sure! I'm here to listen. Tell me what's on your mind.",
  };

  const getBotReply = (userMsg) => {
    const lowerMsg = userMsg.toLowerCase();
    for (const key in botResponses) {
      if (lowerMsg.includes(key)) return botResponses[key];
    }
    return "Hmm... interesting! Tell me more. 🤔";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { text: input, sender: "user" }]);

    // Bot reply after short delay
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: getBotReply(input), sender: "bot" },
      ]);
    }, 500);

    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <h2>💬 ChatBot</h2>
        <button className="back-btn" onClick={goBack}>
          Back
        </button>
      </div>

      <div className="chat-window">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`chat-message ${msg.sender === "user" ? "user" : "bot"}`}
          >
            <span className="sender">{msg.sender === "user" ? "You" : "Bot"}:</span>
            <span className="msg-text">{msg.text}</span>
          </div>
        ))}
        <div ref={chatEndRef}></div>
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default ChatBot;
