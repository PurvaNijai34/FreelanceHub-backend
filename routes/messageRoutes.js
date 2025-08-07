// /server/routes/messageRoutes.js
import express from "express";
import { sendMessage, getConversation } from "../controllers/messageController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// POST /api/messages — send message
router.post("/", protect, sendMessage);

// GET /api/messages/:userId — get conversation with another user
router.get("/:userId", protect, getConversation);

export default router;
