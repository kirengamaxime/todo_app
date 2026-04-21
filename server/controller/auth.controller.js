import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import * as authService from "../services/auth.service.js";
 
export const register = async (req, res, next) => {
  console.log(req.body);

  const { email, password } = req.body; 

  try {
    const user = await authService.findUserByEmail(email); 

    if (user) {
      return res.status(400).json({ error: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await authService.createUser(email, hashedPassword); 

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    next(error);
  }
};

export const login= async (req, res, next) => {
  const { email, password } = req.body;
  console.log("JWT_SECRET:", process.env.JWT_SECRET);
  try{
    const user = await authService.findUserByEmail(email);
    if (!user) {
      return res.status(400).json({ error: "Invalid email or password" });
    }const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ error: "Invalid email or password" });
    }const token = jwt.sign(
  { userId: user.id, email: user.email },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);
    res.json({ token });
  }
   catch (error) {
    next(error);
  }
}
