const { io } = require("socket.io-client");

const socket = io("http://localhost:3000");

socket.on("connect", () => {
  console.log("✅ Connected:", socket.id);

  // send message to server
  socket.emit("message", "Hello from client");
});

// receive message from server
socket.on("message", (data) => {
  console.log("📩 Received:", data);
});

// disconnect event
socket.on("disconnect", () => {
  console.log("❌ Disconnected");
});