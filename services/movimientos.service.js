async function listarMovimientos(request) {
  return await request.get('/api/v1/movimientos');
}

async function obtenerMovimientoPorId(request, id) {
  return await request.get(`/api/v1/movimientos/${id}`);
}

async function listarMovimientosPorUsuario(request, usuarioId) {
  return await request.get(`/api/v1/movimientos/usuario/${usuarioId}`);
}

module.exports = {
  listarMovimientos,
  obtenerMovimientoPorId,
  listarMovimientosPorUsuario
};