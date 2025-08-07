import express from "express";
import { Order } from "../models/Order.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected: Only logged-in users can access

router.get("/", protect, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("gigId", "title price") // get gig title & price
      .populate("sellerId", "name") // ✅ Add this
      .populate("buyerId", "name"); // ✅ Already added for client

    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
export default router;
