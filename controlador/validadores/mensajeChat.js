// Validación de un mensaje de chat. Reglas en un solo sitio.
const { texto, errorDeTexto, PATRON_NOMBRE, FORMATO_NOMBRE } = require('./comun');
const MAX_MENSAJE = 1000, MAX_NOMBRE = 100;

// Devuelve { datos: { contenido, nombre }, errores }
function validar(entrada = {}, { pedirNombre = false } = {}) {
  const errores = {};
  const contenido = texto(entrada.contenido).trim();
  const nombre = texto(entrada.nombre).trim();
  if (!contenido) errores.contenido = 'Escribe un mensaje.';
  else if (contenido.length > MAX_MENSAJE) errores.contenido = `Máximo ${MAX_MENSAJE} caracteres.`;
  else if (errorDeTexto(contenido)) errores.contenido = errorDeTexto(contenido);
  if (pedirNombre && !nombre) errores.nombre = 'Escribe tu nombre.';
  else if (nombre.length > MAX_NOMBRE) errores.nombre = `Máximo ${MAX_NOMBRE} caracteres.`;
  else if (nombre && !PATRON_NOMBRE.test(nombre)) errores.nombre = FORMATO_NOMBRE;
  return { datos: { contenido, nombre }, errores };
}
module.exports = { validar };
