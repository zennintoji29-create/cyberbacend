import User from "../models/User.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const adminStats = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const orders = await Order.countDocuments();
    const products = await Product.countDocuments();
    const revenue = (await Order.find()).reduce((sum, order) => sum + order.total, 0);

    res.json({
      users,
      orders,
      products,
      revenue
    });
  } catch {
    res.status(500).json({ message: "Error fetching stats" });
  }
};
