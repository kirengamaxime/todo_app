import * as userService from "../services/auth.service.js";

// 👥 GET ALL USERS
export const getUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (err) {
    console.error("GET USERS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ❌ DELETE USER (SAFE)
export const removeUser = async (req, res) => {
  try {
    const { id } = req.params;

    const currentUserId = req.user.userId; // from JWT

    await userService.deleteUser(id, currentUserId);

    res.json({ message: "User deleted successfully" });

  } catch (err) {
    console.error("DELETE USER ERROR:", err);
    res.status(400).json({ error: err.message });
  }
};