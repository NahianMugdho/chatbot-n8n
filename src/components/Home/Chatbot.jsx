import React, { useState } from "react";

const ChatBot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    try {
  const response = await fetch("http://localhost:5678/webhook/285e5d0b-ffcf-44e8-a80c-0683966b78a4", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: input }),
  });

  const data = await response.json();

  let reply = data.output;

  // Clean JSON-like wrapper
  // reply = reply
  //   .replace(/^{\s*"reply"\s*:\s*"/, "")
  //   .replace(/"}\s*$/, "");
  // Remove starting { "reply": "
reply = reply.replace(/^\s*\{\s*"reply"\s*:\s*"/, "");

// Remove ending " }
reply = reply.replace(/"\s*\}\s*$/, "");

  setMessages((prev) => [...prev, { sender: "bot", text: reply }]);

} catch (err) {
  setMessages((prev) => [
    ...prev,
    { sender: "bot", text: "Error connecting to chatbot." },
  ]);
}


    setInput("");
  };

  return (
    <div style={styles.container}>
      <h2>Froppy AI Assistant</h2>

      <div style={styles.chatBox}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              ...styles.message,
              alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
              background: msg.sender === "user" ? "#d1e7ff" : "#e3ffe1",
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div style={styles.inputRow}>
        <input
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Froppy something..."
        />
        <button style={styles.button} onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: "400px",
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    marginTop: "20px",
  },
  chatBox: {
    height: "300px",
    overflowY: "auto",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    background: "#fafafa",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  message: {
    padding: "8px 12px",
    borderRadius: "10px",
    maxWidth: "80%",
  },
  inputRow: {
    display: "flex",
    marginTop: "10px",
    gap: "8px",
  },
  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "8px",
    border: "1px solid #aaa",
  },
  button: {
    padding: "8px 12px",
    borderRadius: "8px",
    background: "#007bff",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default ChatBot;
