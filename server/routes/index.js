import { Router } from "express";
import blogsRoutes from "./../routes/blogs/blogs.routes.js";
import authRoutes from "./../routes/auth/auth.routes.js";
import protect from "../middleware/protectRoute.js";

const router = Router();

router.use("/auth", authRoutes);

router.use("/blogs",/*  protect, */ blogsRoutes);

export default router;