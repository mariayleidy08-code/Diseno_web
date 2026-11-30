const express = require("express");
const router = express.Router();
const usuariosController = require("../controllers/usuariosController");
const { validarUsuario, validarIdNumerico } = require("../middlewares/validators");

router.get("/", usuariosController.listarUsuarios);
router.get("/:id", validarIdNumerico, usuariosController.obtenerUsuarioPorId);
router.post("/", validarUsuario, usuariosController.crearUsuario);
router.put("/:id", validarIdNumerico, validarUsuario, usuariosController.actualizarUsuario);
router.delete("/:id", validarIdNumerico, usuariosController.eliminarUsuario);

module.exports = router;
