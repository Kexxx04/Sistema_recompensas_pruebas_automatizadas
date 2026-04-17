async function crearReglaAcumulacion(request, data) {
  return await request.post('/api/v1/reglas-acumulacion', { data });
}

async function listarReglasAcumulacion(request) {
  return await request.get('/api/v1/reglas-acumulacion');
}

async function obtenerReglaAcumulacionPorId(request, id) {
  return await request.get(`/api/v1/reglas-acumulacion/${id}`);
}

async function actualizarReglaAcumulacion(request, id, data) {
  return await request.put(`/api/v1/reglas-acumulacion/${id}`, { data });
}

async function cambiarEstadoReglaAcumulacion(request, id, estado) {
  return await request.patch(`/api/v1/reglas-acumulacion/${id}/estado`, {
    data: { estado }
  });
}

module.exports = {
  crearReglaAcumulacion,
  listarReglasAcumulacion,
  obtenerReglaAcumulacionPorId,
  actualizarReglaAcumulacion,
  cambiarEstadoReglaAcumulacion
};