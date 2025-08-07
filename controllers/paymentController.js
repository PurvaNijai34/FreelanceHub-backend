import dotenv from "dotenv";
dotenv.config();
import Stripe from "stripe";
import { Gig } from "../models/Gig.js";
import { CLIENT_URL } from "../config/config.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (req, res) => {
  try {
    const { gigId } = req.body;
    const gig = await Gig.findById(gigId).populate("seller");

    if (!gig) return res.status(404).json({ message: "Gig not found" });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: gig.title,
              description: gig.description,
            },
            unit_amount: gig.price * 100, // ₹1000 => 100000 paise
          },
          quantity: 1,
        },
      ],
      success_url: `${CLIENT_URL}/order-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${CLIENT_URL}/gigs/${gig._id}`,
      metadata: {
        gigId: gig._id.toString(),
        sellerId: gig.seller._id.toString(),
         buyerId: req.user.id,
      },
    });

    res.status(200).json({ url: session.url });
  } catch (err) {
    console.error("Stripe error:", err.message);
    res.status(500).json({ message: "Payment failed" });
  }
};
