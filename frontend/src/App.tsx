import { useEffect, useState } from 'react';

function App() {
  const [message, setMessage] = useState("");
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [latest, setLatest] = useState("");

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");

    ws.onopen = () => {
      console.log("Connected");
      setSocket(ws);
    };

    ws.onmessage = async (event) => {
      if (event.data instanceof Blob) {
        const text = await event.data.text();
        setLatest(text);
      } else {
        setLatest(event.data);
      }
    };

    return () => {
      if (
        ws.readyState === WebSocket.OPEN ||
        ws.readyState === WebSocket.CONNECTING
      ) {
        ws.close();
      }
    };
  }, []);

  const sendMessage = () => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(message);
    }
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#1e1e1e",
        minHeight: "100vh",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      <h2 style={{ marginBottom: "1rem", color: "#00d8ff" }}>
        WebSocket Messenger
      </h2>

      <input
        type="text"
        onChange={(e) => setMessage(e.target.value)}
        value={message}
        placeholder="Type your message..."
        style={{
          padding: "10px 15px",
          borderRadius: "8px",
          border: "1px solid #444",
          outline: "none",
          marginBottom: "10px",
          backgroundColor: "#2c2c2c",
          color: "#fff",
          width: "300px",
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#00d8ff",
          color: "#000",
          fontWeight: "bold",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        Send
      </button>

      <div
        style={{
          backgroundColor: "#2a2a2a",
          padding: "15px",
          borderRadius: "8px",
          minHeight: "50px",
          minWidth: "300px",
          textAlign: "center",
          fontSize: "1.1rem",
          border: "1px solid #444",
        }}
      >
        {latest || "No messages yet."}
      </div>
    </div>
  );
}

export default App;
