// /server/controllers/webhookController.js

import Stripe from "stripe";
import { Order } from "../models/Order.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const handleStripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("❌ Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // ✅ Only handle checkout completion event
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    try {
      await Order.create({
        gigId: session.metadata.gigId,
        sellerId: session.metadata.sellerId,
        buyerId: session.metadata.buyerId, // ✅ Ensure this is passed
        status: "paid",
      });

      console.log("✅ Order saved in DB");
      res.status(200).send("Webhook handled");
    } catch (err) {
      console.error("❌ Webhook error: Order validation failed:", err.message);
      res.status(500).send("Failed to create order");
    }
  } else {
    res.status(200).send("Event type ignored");
  }
};
