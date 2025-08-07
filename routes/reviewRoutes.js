import express from "express";
import { createReview, getReviewsByGig } from "../controllers/reviewController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createReview);
router.get("/gig/:gigId", getReviewsByGig);

export default router;
