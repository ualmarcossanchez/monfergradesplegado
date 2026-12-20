// REGLAS DE VALIDACIÓN de la solicitud de socorrismo.
// Campos que envía la vista: nombre, telefono, correo, direccion_piscina, fecha_inicio,
// fecha_fin, horario, observaciones (opcional), privacidad.
const { validarCampos, privacidadAceptada, MENSAJE_PRIVACIDAD, fechaReal, hoy, dentroDeUnAnio, MENSAJE_UN_ANIO,
  CONTACTO, PATRON_DIRECCION, FORMATO_DIRECCION, PATRON_HORARIO, FORMATO_HORARIO } = require('./comun');

const REGLAS = {
  ...CONTACTO,
  direccion_piscina: { obligatorio: true, max: 255, patron: PATRON_DIRECCION,
                       mensaje: 'Indica la dirección de la piscina.', formato: FORMATO_DIRECCION },
  fecha_inicio:      { obligatorio: true, max: 10, mensaje: 'Elige la fecha de inicio.' },
  fecha_fin:         { obligatorio: true, max: 10, mensaje: 'Elige una fecha final igual o posterior al inicio.' },
  horario:           { obligatorio: true, max: 100, patron: PATRON_HORARIO,
                       mensaje: 'Indica el horario para el que necesitas socorrista.', formato: FORMATO_HORARIO },
  observaciones:     { obligatorio: false, max: 1000, mensaje: 'Escribe las observaciones.' }
};

function validar(entrada = {}) {
  const { datos, errores } = validarCampos(REGLAS, entrada);
  const ini = errores.fecha_inicio ? null : fechaReal(datos.fecha_inicio);
  const fin = errores.fecha_fin ? null : fechaReal(datos.fecha_fin);
  if (!errores.fecha_inicio) {
    if (!ini) errores.fecha_inicio = 'La fecha de inicio no es válida.';
    else if (ini < hoy()) errores.fecha_inicio = 'La fecha de inicio no puede ser anterior a hoy.';
    else if (ini > dentroDeUnAnio()) errores.fecha_inicio = `La fecha de inicio ${MENSAJE_UN_ANIO}`;
  }
  if (!errores.fecha_fin) {
    if (!fin) errores.fecha_fin = 'La fecha final no es válida.';
    else if (ini && fin < ini) errores.fecha_fin = 'La fecha final debe ser igual o posterior al inicio.';
    else if (fin > dentroDeUnAnio()) errores.fecha_fin = `La fecha final ${MENSAJE_UN_ANIO}`;
  }
  if (!privacidadAceptada(entrada.privacidad)) errores.privacidad = MENSAJE_PRIVACIDAD;
  return { datos, errores };
}
module.exports = { validar, REGLAS };
