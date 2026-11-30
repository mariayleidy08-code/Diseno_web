const store = require("../data/store");

const listarServicios = (req, res) => {
  res.status(200).json({
    estado: "ok",
    total: store.servicios.length,
    datos: store.servicios
  });
};

const obtenerServicioPorId = (req, res) => {
  const servicio = store.servicios.find((s) => s.id === req.idNumerico);
  if (!servicio) {
    return res.status(404).json({
      estado: "error",
      mensaje: `No se encontró ningún servicio con ID ${req.idNumerico}.`
    });
  }
  res.status(200).json({
    estado: "ok",
    datos: servicio
  });
};

const crearServicio = (req, res) => {
  const { codigo, nombre, descripcion = "", precio, disponible = true } = req.body;

  const codigoExiste = store.servicios.some(
    (s) => s.codigo.toUpperCase() === codigo.trim().toUpperCase()
  );
  if (codigoExiste) {
    return res.status(409).json({
      estado: "error",
      mensaje: "Ya existe un servicio registrado con ese código."
    });
  }

  const nuevoId =
    store.servicios.length > 0
      ? Math.max(...store.servicios.map((s) => s.id)) + 1
      : 1;

  const nuevoServicio = {
    id: nuevoId,
    codigo: codigo.trim().toUpperCase(),
    nombre: nombre.trim(),
    descripcion: String(descripcion).trim(),
    precio,
    disponible: Boolean(disponible),
    creadoEn: new Date().toISOString()
  };

  store.servicios.push(nuevoServicio);

  res.status(201).json({
    estado: "ok",
    mensaje: "Servicio creado exitosamente.",
    datos: nuevoServicio
  });
};

const actualizarServicio = (req, res) => {
  const indice = store.servicios.findIndex((s) => s.id === req.idNumerico);
  if (indice === -1) {
    return res.status(404).json({
      estado: "error",
      mensaje: `No se encontró ningún servicio con ID ${req.idNumerico}.`
    });
  }

  const { codigo, nombre, descripcion, precio, disponible } = req.body;
  const codigoDuplicado = store.servicios.some(
    (s) =>
      s.id !== req.idNumerico &&
      s.codigo.toUpperCase() === codigo.trim().toUpperCase()
  );
  if (codigoDuplicado) {
    return res.status(409).json({
      estado: "error",
      mensaje: "El código ya pertenece a otro servicio."
    });
  }

  store.servicios[indice] = {
    ...store.servicios[indice],
    codigo: codigo.trim().toUpperCase(),
    nombre: nombre.trim(),
    descripcion:
      descripcion !== undefined
        ? String(descripcion).trim()
        : store.servicios[indice].descripcion,
    precio,
    disponible:
      disponible !== undefined
        ? Boolean(disponible)
        : store.servicios[indice].disponible,
    actualizadoEn: new Date().toISOString()
  };

  res.status(200).json({
    estado: "ok",
    mensaje: "Servicio actualizado exitosamente.",
    datos: store.servicios[indice]
  });
};

const eliminarServicio = (req, res) => {
  const indice = store.servicios.findIndex((s) => s.id === req.idNumerico);
  if (indice === -1) {
    return res.status(404).json({
      estado: "error",
      mensaje: `No se encontró ningún servicio con ID ${req.idNumerico}.`
    });
  }

  const eliminado = store.servicios.splice(indice, 1)[0];

  res.status(200).json({
    estado: "ok",
    mensaje: "Servicio eliminado exitosamente.",
    datos: eliminado
  });
};

module.exports = {
  listarServicios,
  obtenerServicioPorId,
  crearServicio,
  actualizarServicio,
  eliminarServicio
};
