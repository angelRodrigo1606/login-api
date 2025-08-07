
import express from 'express';
import sequelize from './config/db.js';
import dotenv from 'dotenv';
import router from './router/index.js';

dotenv.config();
const app = express();
app.use(express.json());

// Puerto donde se ejecutará el servidor
const PORT = process.env.PORT || 3000;

// Ruta básica
app.use('/', router)

// Iniciar el servidor
sequelize.sync({ force: false })
  .then(() => {
    console.log('Base de datos sincronizada');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('Error al sincronizar la base de datos:', err);
  });
