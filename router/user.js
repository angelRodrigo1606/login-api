import express from 'express';
import controller from '../controllers/User.controller.js';

const router = express.Router();

// Ruta para obtener información del usuario
router.get('/', controller.getAllUsers);

// Ruta para crear un nuevo usuario
router.post('/', (req, res) => {
  res.send('Usuario creado');
});

// Ruta para obtener todos los usuarios
router.get('/all', (req, res) => {
  res.send('Lista de todos los usuarios');
});

// Ruta para logear un usuario
router.post('/login', controller.loginUser);

export default router;