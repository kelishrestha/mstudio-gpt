import { NextRequest } from "next/server";
import { Server as WSServer, Socket } from "socket.io";

let io: WSServer | undefined = undefined;

export async function GET(req: NextRequest) {
  if (!io) {
    io = new WSServer();
  }

  io.on("connection", (socket: Socket) => {
    console.log("Client connected:", socket.id);

    socket.on("message", (message: string) => {
      console.log("Received:", message);
      io?.emit("message", message);
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  })

  console.log("Socket.io server initialized.");

  return new Response("WebSocket server running", { status: 200 });
}
