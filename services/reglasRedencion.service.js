async function crearReglaRedencion(request, data) {
  return await request.post('/api/v1/reglas-redencion', { data });
}

async function listarReglasRedencion(request) {
  return await request.get('/api/v1/reglas-redencion');
}

async function obtenerReglaRedencionPorId(request, id) {
  return await request.get(`/api/v1/reglas-redencion/${id}`);
}

async function actualizarReglaRedencion(request, id, data) {
  return await request.put(`/api/v1/reglas-redencion/${id}`, { data });
}

async function cambiarEstadoReglaRedencion(request, id, estado) {
  return await request.patch(`/api/v1/reglas-redencion/${id}/estado`, {
    data: { estado }
  });
}

module.exports = {
  crearReglaRedencion,
  listarReglasRedencion,
  obtenerReglaRedencionPorId,
  actualizarReglaRedencion,
  cambiarEstadoReglaRedencion
};