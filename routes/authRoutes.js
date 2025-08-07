import express from "express";
import { register, login, getUserById } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { getAllUsers } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/users", getAllUsers);
// Get single user by ID
router.get("/user/:id", protect, getUserById); 


export default router;