import { supabase } from "../config/supabaseClient.js";

/**
 * CREATE TRIP (Customer only)
 */
export const createTrip = async (req, res) => {
  try {
    const {
      customer_id,
      vehicle_id,
      start_date,
      end_date,
      location,
      distance_km,
      passengers
    } = req.body;

    if (!customer_id || !vehicle_id || !start_date || !location || !distance_km || !passengers) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    // Check vehicle availability
    const { data: vehicle, error: vehicleError } = await supabase
      .from("vehicles")
      .select("*")
      .eq("id", vehicle_id)
      .single();

    if (vehicleError || !vehicle.isAvailable) {
      return res.status(400).json({ message: "Vehicle not available" });
    }

    if (passengers > vehicle.allowed_passengers) {
      return res.status(400).json({ message: "Passengers exceed vehicle capacity" });
    }

    const { error } = await supabase.from("trips").insert([
      {
        customer_id,
        vehicle_id,
        start_date,
        end_date,
        location,
        distance_km,
        passengers
      }
    ]);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    // Make vehicle unavailable
    await supabase
      .from("vehicles")
      .update({ isAvailable: false })
      .eq("id", vehicle_id);

    res.status(201).json({ message: "Trip created successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET TRIP BY ID
 */
export const getTrip = async (req, res) => {
  try {
    const { tripId } = req.params;
    const { data, error } = await supabase
      .from("trips")
      .select("*")
      .eq("id", tripId)
      .single();

    if (error) return res.status(404).json({ message: "Trip not found" });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * UPDATE TRIP
 */
export const updateTrip = async (req, res) => {
  try {
    const { tripId } = req.params;
    const updates = req.body;

    const { error } = await supabase
      .from("trips")
      .update(updates)
      .eq("id", tripId);

    if (error) return res.status(400).json({ error: error.message });

    res.json({ message: "Trip updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * DELETE TRIP
 */
export const deleteTrip = async (req, res) => {
  try {
    const { tripId } = req.params;

    const { error } = await supabase
      .from("trips")
      .delete()
      .eq("id", tripId);

    if (error) return res.status(400).json({ error: error.message });

    res.json({ message: "Trip deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * END TRIP
 */
export const endTrip = async (req, res) => {
  try {
    const { tripId } = req.params;

    // Get trip info
    const { data: trip, error: tripError } = await supabase
      .from("trips")
      .select("*")
      .eq("id", tripId)
      .single();

    if (tripError) return res.status(404).json({ message: "Trip not found" });

    // Get vehicle info
    const { data: vehicle } = await supabase
      .from("vehicles")
      .select("*")
      .eq("id", trip.vehicle_id)
      .single();

    // Calculate tripCost
    const tripCost = trip.distance_km * vehicle.rate_per_km;

    // Update trip and vehicle
    await supabase
      .from("trips")
      .update({ isCompleted: true, tripCost })
      .eq("id", tripId);

    await supabase
      .from("vehicles")
      .update({ isAvailable: true })
      .eq("id", trip.vehicle_id);

    res.json({ message: "Trip ended successfully", tripCost });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
