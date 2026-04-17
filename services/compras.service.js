async function registrarCompra(request, data) {
  return await request.post('/api/v1/compras', { data });
}

async function listarCompras(request) {
  return await request.get('/api/v1/compras');
}

async function obtenerCompraPorId(request, id) {
  return await request.get(`/api/v1/compras/${id}`);
}

module.exports = {
  registrarCompra,
  listarCompras,
  obtenerCompraPorId
};