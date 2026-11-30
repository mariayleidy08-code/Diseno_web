const validarUsuario = (req, res, next) => {
  const { nombre, correo, rol } = req.body;
  const errores = [];

  if (!nombre || typeof nombre !== "string" || nombre.trim().length < 3) {
    errores.push("El campo 'nombre' es obligatorio y debe tener al menos 3 caracteres.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!correo || typeof correo !== "string" || !emailRegex.test(correo.trim())) {
    errores.push("El campo 'correo' es obligatorio y debe tener un formato de email válido.");
  }

  const rolesPermitidos = ["administrador", "cliente", "operador"];
  if (rol && !rolesPermitidos.includes(rol)) {
    errores.push(`El campo 'rol' debe ser uno de: ${rolesPermitidos.join(", ")}.`);
  }

  if (errores.length > 0) {
    return res.status(400).json({
      estado: "error",
      mensaje: "Error de validación en los datos enviados.",
      errores
    });
  }

  next();
};

const validarServicio = (req, res, next) => {
  const { codigo, nombre, precio } = req.body;
  const errores = [];

  if (!codigo || typeof codigo !== "string" || codigo.trim().length < 3) {
    errores.push("El campo 'codigo' es obligatorio (ej. SRV-003).");
  }

  if (!nombre || typeof nombre !== "string" || nombre.trim().length < 3) {
    errores.push("El campo 'nombre' es obligatorio y debe tener al menos 3 caracteres.");
  }

  if (precio === undefined || typeof precio !== "number" || precio < 0) {
    errores.push("El campo 'precio' es obligatorio y debe ser un número mayor o igual a 0.");
  }

  if (errores.length > 0) {
    return res.status(400).json({
      estado: "error",
      mensaje: "Error de validación en los datos del servicio.",
      errores
    });
  }

  next();
};

const validarIdNumerico = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      estado: "error",
      mensaje: "El parámetro 'id' debe ser un número entero positivo."
    });
  }
  req.idNumerico = id;
  next();
};

module.exports = {
  validarUsuario,
  validarServicio,
  validarIdNumerico
};
