import mongoose from "mongoose";
import express from "express";
import Stripe from "stripe";
import { Order } from "../models/Order.js";

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Stripe requires raw body for signature verification
router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const sig = req.headers["stripe-signature"];

    try {
      const event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );

      if (event.type === "checkout.session.completed") {
        const session = event.data.object;

        const metadata = session.metadata;

        
        await Order.create({
          gigId: new mongoose.Types.ObjectId(session.metadata.gigId),
          sellerId: new mongoose.Types.ObjectId(session.metadata.sellerId),
          buyerId: new mongoose.Types.ObjectId(session.metadata.buyerId),
          status: "paid",
        });

        console.log("✅ Order saved in DB");
      }

      res.status(200).json({ received: true });
    } catch (err) {
      console.error("❌ Webhook error:", err.message);
      res.status(400).send(`Webhook Error: ${err.message}`);
    }
  }
);

export default router;
