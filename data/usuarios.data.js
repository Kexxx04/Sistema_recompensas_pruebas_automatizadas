// data/usuarios.data.js
const usuarioValido = {
  tipo_documento: 'CC',
  numero_documento: `10${Date.now()}`,
  nombre: 'Usuario Prueba',
  correo: `usuario${Date.now()}@mail.com`,
  telefono: '3001234567'
};

const usuarioInvalido = {
  tipo_documento: 'CC',
  numero_documento: '',
  nombre: ''
};

module.exports = {
  usuarioValido,
  usuarioInvalido
};