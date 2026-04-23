import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import * as authService from "../services/auth.service.js";

// 📝 REGISTER
export const register = async (req, res, next) => {
  console.log(req.body);

  const { email, password, role } = req.body;

  try {
    // 🔍 Check if user exists
    const user = await authService.findUserByEmail(email);

    if (user) {
      return res.status(400).json({ error: "User already exists" });
    }

    // 🔐 Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Set role (default = user)
    const userRole = role === "admin" ? "admin" : "user";

    // 💾 Save user
    await authService.createUser(email, hashedPassword, userRole);

    res.status(201).json({
      message: "User registered successfully",
      role: userRole
    });

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    next(error);
  }
};

// 🔐 LOGIN
export const login = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    // 🔍 Find user
    const user = await authService.findUserByEmail(email);

    if (!user) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    // 🔑 Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    // 🎟️ Create token WITH ROLE
    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role   // ⭐ IMPORTANT
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token });

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    next(error);
  }
};