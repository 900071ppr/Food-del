import express from "express";
import { loginUser, registerUser } from "../controllers/userController.js"; // Ensure correct file name

const userRouter = express.Router();

// Routes
userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

export default userRouter;
