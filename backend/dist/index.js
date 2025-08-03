"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// server.ts
const ws_1 = __importStar(require("ws"));
const http_1 = __importDefault(require("http"));
const tasks = [];
const server = http_1.default.createServer((_, res) => {
    res.writeHead(200);
    res.end("📝 Collaborative To-Do WebSocket Server");
});
const wss = new ws_1.WebSocketServer({ server });
wss.on("connection", (ws) => {
    // 1) Send current tasks on connect
    ws.send(JSON.stringify({ type: "sync", tasks }));
    ws.on("message", (msg) => {
        try {
            const data = JSON.parse(msg.toString());
            switch (data.type) {
                case "add": {
                    const newTask = {
                        id: Date.now().toString(),
                        text: data.text,
                        done: false,
                    };
                    tasks.push(newTask);
                    break;
                }
                case "toggle": {
                    const t = tasks.find((t) => t.id === data.id);
                    if (t)
                        t.done = !t.done;
                    break;
                }
            }
            // 2) Broadcast updated list to everyone
            const payload = JSON.stringify({ type: "sync", tasks });
            wss.clients.forEach((client) => {
                if (client.readyState === ws_1.default.OPEN) {
                    client.send(payload);
                }
            });
        }
        catch (err) {
            console.error("Invalid message", err);
        }
    });
});
server.listen(8080, () => console.log(`✅ Server listening on ws://localhost:8080`));
