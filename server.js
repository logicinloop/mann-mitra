const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Simple AI-like chatbot API
app.post("/api/chat", (req, res) => {
  const userMessage = req.body.message.toLowerCase();
  let botReply = "I'm here to listen. Can you tell me more?";

  if (userMessage.includes("sad") || userMessage.includes("depressed")) {
    botReply = "I’m sorry you’re feeling this way 💙. Try writing in your journal or taking a deep breath.";
  } else if (userMessage.includes("happy")) {
    botReply = "That’s amazing! Keep holding on to that feeling 🌸.";
  } else if (userMessage.includes("anxious")) {
    botReply = "Try this: inhale for 4 seconds, hold for 4, exhale for 4. Repeat a few times 🌬️.";
  }

  res.json({ reply: botReply });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
