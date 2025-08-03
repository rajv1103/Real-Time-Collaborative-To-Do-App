# 📝 CollabTask - Real-Time Collaborative To-Do App

A full-stack real-time collaborative to-do list built with **React**, **TypeScript**, and **WebSockets**. This project allows multiple users to view and update a shared task list in real time — no page refresh required.

## 🚀 Features

- 🔄 **Live updates** across all clients using WebSockets
- ✅ Add & toggle tasks instantly
- 📦 Lightweight backend (Node.js + ws)
- 🎨 Clean UI with inline styling (React)
- 🧠 Beginner-friendly full-stack concept
- 🧪 Works across multiple tabs or browsers

## 🧠 Tech Stack

- **Frontend:** React + TypeScript
- **Backend:** Node.js + `ws` (WebSocket)
- **Transport:** Native WebSocket Protocol

## 📸 Demo

![demo gif or screenshot here]

> Open the app in two tabs or browsers — add or toggle tasks and watch them sync instantly!

## 📂 Project Structure

websocket-todo/
│ └── App.tsx # UI and WebSocket client
├── server/ # Node.js backend
│ └── src/index.ts # WebSocket server logic
├── README.md
└── package.json

## 🛠️ Getting Started

### Prerequisites

- Node.js ≥ 14
- npm

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/websocket-todo.git
cd websocket-todo
npm install ws

3. Start the Server
```bash
npx ts-node server/server.ts
# or compile and run if using plain JS

4. Start the React App
```bash

cd client
npm install
npm start
Ensure the backend is running at ws://localhost:8080.

🌍 Use Cases & Ideas
Pair programming task sync

Simple team planning board

Foundation for multiplayer games or collaborative apps

Real-time voting, shopping lists, or classroom tasks


🤝 Contributing
PRs are welcome! For major changes, open an issue first to discuss what you'd like to change.




