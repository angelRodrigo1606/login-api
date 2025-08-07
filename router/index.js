import express from 'express';
import userRouter from './user.js';

const router = express.Router();

// Usar el router de usuario
router.use('/user', userRouter);

export default router;