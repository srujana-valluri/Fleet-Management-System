// routes/user.routes.js
import express from "express";
import { signup, getUsers } from "../controllers/user.controller.js";

const router = express.Router();

// Create a new user
router.post("/signup", signup);

// Get all users
router.get("/", getUsers);

export default router;
