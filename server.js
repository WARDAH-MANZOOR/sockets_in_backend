"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express"); // For HTTP routes
var http = require("http"); // For creating the HTTP server
var socket_io_1 = require("socket.io"); // For WebSocket communication
var app = (0, express_1.default)();
var port = 3000;
// Create an HTTP server and wrap it with Socket.IO
var server = http.createServer(app);
var io = new socket_io_1.Server(server, {
    cors: {
        origin: "*", // Allow requests from any origin (use specific origins in production)
        methods: ["GET", "POST"],
    },
});
// Define a basic route
app.get("/", function (req, res) {
    res.send("Socket.IO server is running!");
});
// Handle socket connection
io.on("connection", function (socket) {
    console.log("Client connected: ".concat(socket.id));
    socket.on("message", function (data) {
        console.log("Message from client ".concat(socket.id, ":"), data);
        socket.emit("response", "Received your message: ".concat(data));
    });
    socket.on("disconnect", function () {
        console.log("Client disconnected: ".concat(socket.id));
    });
});
// Start the server
server.listen(port, function () {
    console.log("Server is running on http://localhost:".concat(port));
});
