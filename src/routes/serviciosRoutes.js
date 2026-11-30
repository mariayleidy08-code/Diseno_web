const express = require("express");
const router = express.Router();
const serviciosController = require("../controllers/serviciosController");
const { validarServicio, validarIdNumerico } = require("../middlewares/validators");

router.get("/", serviciosController.listarServicios);
router.get("/:id", validarIdNumerico, serviciosController.obtenerServicioPorId);
router.post("/", validarServicio, serviciosController.crearServicio);
router.put("/:id", validarIdNumerico, validarServicio, serviciosController.actualizarServicio);
router.delete("/:id", validarIdNumerico, serviciosController.eliminarServicio);

module.exports = router;
