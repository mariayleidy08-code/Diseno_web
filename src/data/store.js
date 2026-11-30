// Almacenamiento en memoria simulando capa de persistencia para pruebas inmediatas
let usuarios = [
  {
    id: 1,
    nombre: "Leidy Muñoz",
    correo: "leidy.munoz@ejemplo.com",
    rol: "administrador",
    activo: true,
    creadoEn: "2026-11-29T10:00:00.000Z"
  },
  {
    id: 2,
    nombre: "Carlos Pérez",
    correo: "carlos.perez@ejemplo.com",
    rol: "cliente",
    activo: true,
    creadoEn: "2026-11-29T10:15:00.000Z"
  }
];

let servicios = [
  {
    id: 1,
    codigo: "SRV-001",
    nombre: "Asesoría Contable y Financiera",
    descripcion: "Consultoría integral para gestión tributaria y administrativa de pymes.",
    precio: 150000,
    disponible: true,
    creadoEn: "2026-11-29T10:30:00.000Z"
  },
  {
    id: 2,
    codigo: "SRV-002",
    nombre: "Implementación de Software Administrativo",
    descripcion: "Configuración, migración de datos y capacitación en herramientas de gestión.",
    precio: 320000,
    disponible: true,
    creadoEn: "2026-11-29T10:45:00.000Z"
  }
];

module.exports = {
  usuarios,
  servicios
};
