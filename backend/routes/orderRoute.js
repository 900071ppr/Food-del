import express from "express"
import authMiddleware from "../middleware/auth.js"
import { placeOrder, verifyOrder, userOrders,listOrders,updateStatus } from "../controllers/orderController.js"

const orderRouter = express.Router();

orderRouter.post("/place",authMiddleware,placeOrder);
orderRouter.post("/verify",verifyOrder)
orderRouter.post("/userorders",authMiddleware, userOrders)
orderRouter.get("/list",listOrders)
orderRouter.post("/status",updateStatus)

export default orderRouter;




// import express from "express";
// import authMiddleware from "../middleware/auth.js";
// import { placeOrder, verifyOrder, userOrders, listOrders, updateStatus } from "../controllers/orderController.js";

// const orderRouter = express.Router();

// // Place order (protected)
// orderRouter.post("/place", authMiddleware, placeOrder);

// // Verify payment/order
// orderRouter.post("/verify", authMiddleware, verifyOrder);

// // Get logged-in user's orders
// orderRouter.get("/userorders", authMiddleware, userOrders);

// // Get all orders (admin)
// orderRouter.get("/list", authMiddleware, listOrders);

// // Update order status (admin)
// orderRouter.put("/status", authMiddleware, updateStatus);

// export default orderRouter;

