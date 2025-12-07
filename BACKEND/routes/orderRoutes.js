import express from "express";
import { auth } from "../middleware/authMiddleware.js";
import {
  createOrder,
  getUserOrders,
  getAllOrders
} from "../controllers/orderController.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// User
router.post("/", auth, createOrder);
router.get("/my-orders", auth, getUserOrders);

// Admin
router.get("/", auth, adminOnly, getAllOrders);

export default router;
