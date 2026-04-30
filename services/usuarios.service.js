// services/usuarios.service.js
async function crearUsuario(request, data) {
  return await request.post('/api/v1/usuarios', {
    data
  });
}

async function registrarUsuario(request, data) {
  return await request.post('/api/v1/usuarios/registro', {
    data
  });
}

async function iniciarSesion(request, data) {
  return await request.post('/api/v1/usuarios/login', {
    data
  });
}

async function listarUsuarios(request) {
  return await request.get('/api/v1/usuarios');
}

async function obtenerUsuarioPorId(request, id) {
  return await request.get(`/api/v1/usuarios/${id}`);
}

async function obtenerSaldoUsuario(request, id) {
  return await request.get(`/api/v1/usuarios/${id}/saldo`);
}

async function cambiarEstadoUsuario(request, id, estado) {
  return await request.patch(`/api/v1/usuarios/${id}/estado`, {
    data: { estado }
  });
}

module.exports = {
  crearUsuario,
  registrarUsuario,
  iniciarSesion,
  listarUsuarios,
  obtenerUsuarioPorId,
  obtenerSaldoUsuario,
  cambiarEstadoUsuario
};
