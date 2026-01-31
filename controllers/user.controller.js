import { supabase } from "../config/supabaseClient.js";

// Signup a new user
export const signup = async (req, res) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "Request body is missing or empty" });
    }

    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res
        .status(400)
        .json({ message: "All fields (name, email, password, role) are required" });
    }

    if (!["customer", "owner", "driver"].includes(role)) {
      return res
        .status(400)
        .json({ message: "Invalid role. Must be customer, owner, or driver" });
    }

    // 1. Create user in Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      return res.status(400).json({ message: error.message });
    }

    // 2. Insert user profile (NO password here)
    const { error: dbError } = await supabase.from("users").insert({
      id: data.user.id,
      name,
      email,
      role,
    });

    if (dbError) {
      return res.status(400).json({ message: dbError.message });
    }

    return res.status(201).json({
      message: "User created successfully",
      user: {
        id: data.user.id,
        name,
        email,
        role,
      },
    });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Get all users
export const getUsers = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("id, name, email, role, created_at");

    if (error) {
      return res.status(400).json({ message: error.message });
    }

    return res.status(200).json(data);
  } catch (err) {
    console.error("GetUsers error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
