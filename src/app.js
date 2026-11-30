require("dotenv").config();
const express = require("express");
const cors = require("cors");

const usuariosRoutes = require("./routes/usuariosRoutes");
const serviciosRoutes = require("./routes/serviciosRoutes");

const app = express();
const PORT = process.env.PORT || 3000;
const API_PREFIX = process.env.API_PREFIX || "/api/v1";

app.use(cors());
app.use(express.json());

// Endpoint raíz de verificación del estado del servicio
app.get("/", (req, res) => {
  res.status(200).json({
    estado: "ok",
    servicio: "API REST - Proyecto Formativo ADSO",
    evidencia: "GA7-220501096-AA5-EV03",
    version: "1.0.0",
    endpoints: {
      usuarios: `${API_PREFIX}/usuarios`,
      servicios: `${API_PREFIX}/servicios`
    }
  });
});

// Rutas principales
app.use(`${API_PREFIX}/usuarios`, usuariosRoutes);
app.use(`${API_PREFIX}/servicios`, serviciosRoutes);

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).json({
    estado: "error",
    mensaje: `La ruta ${req.originalUrl} no existe en este servidor.`
  });
});

// Manejo global de errores (500 / JSON malformado)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      estado: "error",
      mensaje: "El cuerpo de la petición contiene un JSON con sintaxis inválida."
    });
  }
  console.error(err.stack);
  res.status(500).json({
    estado: "error",
    mensaje: "Error interno del servidor."
  });
});

app.listen(PORT, () => {
  console.log(`Servidor API REST ejecutándose en http://localhost:${PORT}`);
});
