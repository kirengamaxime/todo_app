import express from 'express';
import { verifyToken } from "../middleware/auth.middleware.js";
import { login, register } from "../controller/auth.controller.js";

const router = express.Router();

router.get('/', (req, res) => res.json({ message: 'Auth API is working' }));
router.post('/register', register);
router.post('/login', login);

export default router;