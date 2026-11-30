const store = require("../data/store");

const listarUsuarios = (req, res) => {
  res.status(200).json({
    estado: "ok",
    total: store.usuarios.length,
    datos: store.usuarios
  });
};

const obtenerUsuarioPorId = (req, res) => {
  const usuario = store.usuarios.find((u) => u.id === req.idNumerico);
  if (!usuario) {
    return res.status(404).json({
      estado: "error",
      mensaje: `No se encontró ningún usuario con ID ${req.idNumerico}.`
    });
  }
  res.status(200).json({
    estado: "ok",
    datos: usuario
  });
};

const crearUsuario = (req, res) => {
  const { nombre, correo, rol = "cliente", activo = true } = req.body;

  const correoExiste = store.usuarios.some(
    (u) => u.correo.toLowerCase() === correo.trim().toLowerCase()
  );
  if (correoExiste) {
    return res.status(409).json({
      estado: "error",
      mensaje: "Ya existe un usuario registrado con ese correo electrónico."
    });
  }

  const nuevoId =
    store.usuarios.length > 0
      ? Math.max(...store.usuarios.map((u) => u.id)) + 1
      : 1;

  const nuevoUsuario = {
    id: nuevoId,
    nombre: nombre.trim(),
    correo: correo.trim().toLowerCase(),
    rol,
    activo: Boolean(activo),
    creadoEn: new Date().toISOString()
  };

  store.usuarios.push(nuevoUsuario);

  res.status(201).json({
    estado: "ok",
    mensaje: "Usuario creado exitosamente.",
    datos: nuevoUsuario
  });
};

const actualizarUsuario = (req, res) => {
  const indice = store.usuarios.findIndex((u) => u.id === req.idNumerico);
  if (indice === -1) {
    return res.status(404).json({
      estado: "error",
      mensaje: `No se encontró ningún usuario con ID ${req.idNumerico}.`
    });
  }

  const { nombre, correo, rol, activo } = req.body;
  const correoDuplicado = store.usuarios.some(
    (u) =>
      u.id !== req.idNumerico &&
      u.correo.toLowerCase() === correo.trim().toLowerCase()
  );
  if (correoDuplicado) {
    return res.status(409).json({
      estado: "error",
      mensaje: "El correo electrónico ya está en uso por otro usuario."
    });
  }

  store.usuarios[indice] = {
    ...store.usuarios[indice],
    nombre: nombre.trim(),
    correo: correo.trim().toLowerCase(),
    rol: rol || store.usuarios[indice].rol,
    activo: activo !== undefined ? Boolean(activo) : store.usuarios[indice].activo,
    actualizadoEn: new Date().toISOString()
  };

  res.status(200).json({
    estado: "ok",
    mensaje: "Usuario actualizado exitosamente.",
    datos: store.usuarios[indice]
  });
};

const eliminarUsuario = (req, res) => {
  const indice = store.usuarios.findIndex((u) => u.id === req.idNumerico);
  if (indice === -1) {
    return res.status(404).json({
      estado: "error",
      mensaje: `No se encontró ningún usuario con ID ${req.idNumerico}.`
    });
  }

  const eliminado = store.usuarios.splice(indice, 1)[0];

  res.status(200).json({
    estado: "ok",
    mensaje: "Usuario eliminado exitosamente.",
    datos: eliminado
  });
};

module.exports = {
  listarUsuarios,
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
};
