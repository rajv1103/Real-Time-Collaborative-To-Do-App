import WebSocket, { WebSocketServer } from "ws";
import http from "http"


const server = http.createServer((req, res) => {
   console.log(`${new Date()} Recieved request for ${req.url}`);
   res.end("HI there");
})

const wss = new WebSocketServer({ server });
wss.on('connection', (ws: any) => {
   ws.on('error', console.error);

   ws.on('message', (data:any) => {
      wss.clients.forEach((client) => {
         if (client.readyState === WebSocket.OPEN) {
            client.send(data);
         }
      });
   });
   ws.send('Hii from Server');

})

server.listen(8080, () => {
   console.log(`${new Date()} Server is listening on port 8080`);
});