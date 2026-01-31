 import { supabase } from "../config/supabaseClient.js";

/* TOTAL COUNTS */
export const getCounts = async (req, res) => {
  try {
    const users = await supabase.from("users").select("*", { count: "exact", head: true });
    const vehicles = await supabase.from("vehicles").select("*", { count: "exact", head: true });
    const trips = await supabase.from("trips").select("*", { count: "exact", head: true });

    res.status(200).json({
      total_users: users.count,
      total_vehicles: vehicles.count,
      total_trips: trips.count
    });
  } catch (err) {
    res.status(500).json(err);
  }
};

/* TRIP STATUS */
export const getTripStatus = async (req, res) => {
  try {
    const completed = await supabase
      .from("trips")
      .select("*", { count: "exact", head: true })
      .eq("iscompleted", true);

    const ongoing = await supabase
      .from("trips")
      .select("*", { count: "exact", head: true })
      .eq("iscompleted", false);

    res.status(200).json({
      completed_trips: completed.count,
      ongoing_trips: ongoing.count
    });
  } catch (err) {
    res.status(500).json(err);
  }
};

/* TOTAL REVENUE */
export const getTotalRevenue = async (req, res) => {
  const { data, error } = await supabase
    .from("trips")
    .select("tripcost");

  if (error) return res.status(500).json(error);

  const totalRevenue = data.reduce((sum, t) => sum + t.tripcost, 0);

  res.status(200).json({ total_revenue: totalRevenue });
};

/* REVENUE PER VEHICLE */
export const getRevenueByVehicle = async (req, res) => {
  const { data, error } = await supabase
    .from("trips")
    .select(`
      tripcost,
      vehicles(name)
    `);

  if (error) return res.status(500).json(error);

  const revenueMap = {};

  data.forEach(t => {
    const vehicleName = t.vehicles?.name;
    if (!vehicleName) return;

    revenueMap[vehicleName] =
      (revenueMap[vehicleName] || 0) + t.tripcost;
  });

  res.status(200).json(revenueMap);
};
