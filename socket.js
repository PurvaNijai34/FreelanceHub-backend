// // /server/socket.js

// let io;

// export const initSocket = async (server) => {
//   const { Server } = await import("socket.io");
//   io = new Server(server, {
//     cors: {
//       origin: "http://localhost:5173", // or your frontend URL
//       methods: ["GET", "POST"],
//     },
//   });

//   io.on("connection", (socket) => {
    

//     // Join user's own room
//     socket.on("join", (userId) => {
//       socket.join(userId);
     
//     });

//     // Receive and forward messages
   

//     socket.on(
//       "sendMessage",
//       ({ sender, receiver, content, _id, timestamp }) => {
        
//         io.to(receiver).emit("receiveMessage", {
//           sender,
//           content,
//           _id,
//           timestamp: timestamp || new Date(),
//         });
//       }
//     );

//     socket.on("disconnect", () => {
      
//     });
//   });
// };

// export const getIO = () => {
//   if (!io) throw new Error("Socket.io not initialized");
//   return io;
// };



import dotenv from "dotenv";
dotenv.config();

let io;

export const initSocket = async (server) => {
  const { Server } = await import("socket.io");
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL, // ✅ now dynamic
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    socket.on("join", (userId) => {
      socket.join(userId);
    });

    socket.on("sendMessage", ({ sender, receiver, content, _id, timestamp }) => {
      io.to(receiver).emit("receiveMessage", {
        sender,
        content,
        _id,
        timestamp: timestamp || new Date(),
      });
    });

    socket.on("disconnect", () => {
      // cleanup if needed
    });
  });
};

export const getIO = () => {
  if (!io) throw new Error("Socket.io not initialized");
  return io;
};
