// /server/controllers/gigController.js
import { Gig } from "../models/Gig.js";

export const createGig = async (req, res) => {
 
  try {
    const imagePaths = req.files.map((file) => `/uploads/${file.filename}`);

    const gig = await Gig.create({
      ...req.body,
      images: imagePaths,
      seller: req.user.id,
    });

    res.status(201).json(gig);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllGigs = async (req, res) => {
  try {
    const query = {};

    // Check if sellerId is passed in query (e.g., for Freelancer profile)
    if (req.query.sellerId) {
      query.seller = req.query.sellerId;
    }

    const gigs = await Gig.find(query).populate("seller", "name role");
    res.status(200).json(gigs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getGigById = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id).populate(
      "seller",
      "name role"
    );
    if (!gig) return res.status(404).json({ message: "Gig not found" });
    res.json(gig);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    if (!gig) return res.status(404).json({ message: "Gig not found" });
    if (gig.seller.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    const updated = await Gig.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    if (!gig) return res.status(404).json({ message: "Gig not found" });
    if (gig.seller.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    await gig.deleteOne();
    res.json({ message: "Gig deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
