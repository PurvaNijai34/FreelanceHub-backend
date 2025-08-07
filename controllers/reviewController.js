import Review from "../models/reviewModel.js";

// POST /api/reviews
export const createReview = async (req, res) => {
  try {
    const { gigId, rating, comment } = req.body;

    const alreadyReviewed = await Review.findOne({
      user: req.user._id,
      gig: gigId,
    });

    if (alreadyReviewed) {
      return res.status(400).json({ message: "You have already reviewed this gig" });
    }

    const review = new Review({
      user: req.user._id,
      gig: gigId,
      rating,
      comment,
    });

    const saved = await review.save();
    res.status(201).json(saved);
  } catch (error) {
   console.error("❌ Error in createReview:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/reviews/gig/:gigId
export const getReviewsByGig = async (req, res) => {
  try {
    const reviews = await Review.find({ gig: req.params.gigId })
      .populate("user", "name role");

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
};
