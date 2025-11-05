import express from "express"
import { addOrder, getOrderById, updateOrderStatus } from "../controllers/orderController.js"
import { protect, admin } from "../middlewares/authMiddleware.js"

const router = express.Router();
router.route('/').post (protect, addOrder);
router.route('/:id').get (protect, getOrderById).put(protect, admin, updateOrderStatus);
export default router;

