 import express from "express";
import {
  getCounts,
  getTripStatus,
  getTotalRevenue,
  getRevenueByVehicle
} from "../controllers/analytics.controller.js";

const router = express.Router();

router.get("/counts", getCounts);
router.get("/trip-status", getTripStatus);
router.get("/revenue", getTotalRevenue);
router.get("/revenue-by-vehicle", getRevenueByVehicle);

export default router;
