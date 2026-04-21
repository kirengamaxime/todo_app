import express from 'express';
import cors from 'cors';
import todoRoutes from './routes/todoRoute.js';
import authRoutes from './routes/auth.route.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes); 

export default app;