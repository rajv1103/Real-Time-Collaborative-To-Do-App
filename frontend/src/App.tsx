// App.tsx
import { useEffect, useState } from "react";

interface Task { id: string; text: string; done: boolean; }

export default function App() {
  const [socket, setSocket] = useState<WebSocket>();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newText, setNewText] = useState("");

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    ws.onopen = () => setSocket(ws);

    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.type === "sync") {
        setTasks(msg.tasks);
      }
    };

    return () => ws.close();
  }, []);

  const send = (obj: object) => {
    socket?.readyState === WebSocket.OPEN && socket.send(JSON.stringify(obj));
  };

  const addTask = () => {
    if (!newText.trim()) return;
    send({ type: "add", text: newText.trim() });
    setNewText("");
  };

  const toggle = (id: string) => send({ type: "toggle", id });

  return (
    <div style={{
      fontFamily: "Segoe UI, sans-serif",
      background: "#f4f4f4",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "2rem"
    }}>
      <h1 style={{ color: "#333" }}>📝 Real-Time To-Do</h1>

      <div style={{ marginBottom: "1rem", display: "flex", gap: "0.5rem" }}>
        <input
          value={newText}
          onChange={e => setNewText(e.target.value)}
          placeholder="New task…"
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
            flexGrow: 1
          }}
        />
        <button
          onClick={addTask}
          style={{
            padding: "0.5rem 1rem",
            border: "none",
            borderRadius: "4px",
            background: "#28a745",
            color: "#fff",
            cursor: "pointer"
          }}
        >
          Add
        </button>
      </div>

      <ul style={{
        listStyle: "none",
        padding: 0,
        width: "100%",
        maxWidth: "400px"
      }}>
        {tasks.map(t => (
          <li key={t.id}
              onClick={() => toggle(t.id)}
              style={{
                background: "#fff",
                marginBottom: "0.5rem",
                padding: "0.75rem 1rem",
                borderRadius: "4px",
                border: "1px solid #ddd",
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
                opacity: t.done ? 0.6 : 1,
                textDecoration: t.done ? "line-through" : "none"
              }}
          >
            <input
              type="checkbox"
              checked={t.done}
              readOnly
              style={{ marginRight: "0.75rem" }}
            />
            {t.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
