import express, { Router } from "express";
import * as authController from "../../controllers/users/users.controller.js";

const router = Router();

// Signup
router.post('/signup', authController.signUp);

// Login
router.post('/login', authController.login);

export default router;