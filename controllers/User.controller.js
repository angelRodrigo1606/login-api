import e from 'express';
import db from '../config/db.js';
import User from '../models/User.js';

const loginUser = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ where: { username, password } });
    if (user) {
      res.status(200).send(`Usuario ${username} logueado`);
    } else {
      res.status(401).send('Credenciales incorrectas');
    }
  } catch (error) {
    res.status(500).send('Error al autenticar el usuario');
  }
}
const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).send('Error al obtener los usuarios');
    console.log(error);
  }
}

export default { loginUser, getAllUsers };