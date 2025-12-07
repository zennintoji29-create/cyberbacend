import express from "express";
import { adminStats } from "../controllers/adminController.js";
import { auth } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.get("/stats", auth, adminOnly, adminStats);

export default router;
