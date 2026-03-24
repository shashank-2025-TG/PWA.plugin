import { useState } from "react";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  async function askGemini() {
    try {
      console.log("Sending question:", question);

      const res = await fetch("http://127.0.0.1:3000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();

      console.log("Response:", data);

      setAnswer(data.answer);
    } catch (err) {
      console.error("Error:", err);
      setAnswer("Something went wrong. Check console.");
    }
  }

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h2>Gemini AI App</h2>

      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask something..."
        style={{
          padding: "8px",
          marginRight: "10px",
          background: "#222",
          color: "white",
          border: "1px solid gray",
        }}
      />

      <button
        onClick={askGemini}
        style={{
          padding: "8px 12px",
          background: "#333",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Ask
      </button>

      <div style={{ marginTop: "20px" }}>
        <strong>Answer:</strong>
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default App;