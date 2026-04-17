async function registrarRedencion(request, data) {
  return await request.post('/api/v1/redenciones', { data });
}

async function listarRedenciones(request) {
  return await request.get('/api/v1/redenciones');
}

async function obtenerRedencionPorId(request, id) {
  return await request.get(`/api/v1/redenciones/${id}`);
}

module.exports = {
  registrarRedencion,
  listarRedenciones,
  obtenerRedencionPorId
};