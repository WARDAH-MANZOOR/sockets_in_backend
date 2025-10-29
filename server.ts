import express, { Request, Response } from "express"; // For HTTP routes
import * as http from "http"; // For creating the HTTP server
import { Server, Socket } from "socket.io"; // For WebSocket communication

const app = express();
const port = 3000;

// Create an HTTP server and wrap it with Socket.IO
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow requests from any origin (use specific origins in production)
    methods: ["GET", "POST"],
  },
});

// Define a basic route
app.get("/", (req: Request, res: Response) => {
  res.send("Socket.IO server is running!");
});

// Handle socket connection
io.on("connection", (socket: Socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on("message", (data) => {
    console.log(`Message from client ${socket.id}:`, data);
    socket.emit("response", `Received your message: ${data}`);
  });

  socket.on("disconnect", () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// Start the server
server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
