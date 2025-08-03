// server.ts
import WebSocket, { WebSocketServer } from "ws";
import http from "http";

interface Task {
  id: string;
  text: string;
  done: boolean;
}

const tasks: Task[] = [];

const server = http.createServer((_, res) => {
  res.writeHead(200);
  res.end("📝 Collaborative To-Do WebSocket Server");
});

const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  // 1) Send current tasks on connect
  ws.send(JSON.stringify({ type: "sync", tasks }));

  ws.on("message", (msg) => {
    try {
      const data = JSON.parse(msg.toString());
      switch (data.type) {
        case "add": {
          const newTask: Task = {
            id: Date.now().toString(),
            text: data.text,
            done: false,
          };
          tasks.push(newTask);
          break;
        }
        case "toggle": {
          const t = tasks.find((t) => t.id === data.id);
          if (t) t.done = !t.done;
          break;
        }
      }
      // 2) Broadcast updated list to everyone
      const payload = JSON.stringify({ type: "sync", tasks });
      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(payload);
        }
      });
    } catch (err) {
      console.error("Invalid message", err);
    }
  });
});

server.listen(8080, () =>
  console.log(`✅ Server listening on ws://localhost:8080`)
);
