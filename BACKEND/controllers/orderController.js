import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  try {
    const order = await Order.create({ ...req.body, userId: req.user.id });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: "Error placing order", err });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id });
    res.json(orders);
  } catch {
    res.status(500).json({ message: "Error fetching user orders" });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch {
    res.status(500).json({ message: "Error fetching orders" });
  }
};
