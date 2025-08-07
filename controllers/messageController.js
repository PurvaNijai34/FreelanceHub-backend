// /server/controllers/messageController.js
import { Message } from "../models/Message.js";

// 📨 Send a new message
export const sendMessage = async (req, res) => {
  try {
    const { receiver, content } = req.body;
    const sender = req.user.id;

    const newMessage = await Message.create({
      sender,
      receiver,
      content,
    });

    res.status(201).json(newMessage);
  } catch (err) {
    res.status(500).json({ message: "Failed to send message" });
  }
};

// 📩 Get all messages between current user and another user
export const getConversation = async (req, res) => {
  try {
    const userId = req.user.id;
    const otherUserId = req.params.userId;

    const messages = await Message.find({
      $or: [
        { sender: userId, receiver: otherUserId },
        { sender: otherUserId, receiver: userId },
      ],
    })
      .sort({ createdAt: 1 })
      .populate("sender", "name")
      .populate("receiver", "name");

    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json({ message: "Failed to load conversation" });
  }
};
