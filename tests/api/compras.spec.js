const { test, expect } = require('@playwright/test');
const { crearUsuario } = require('../../services/usuarios.service');
const { crearReglaAcumulacion } = require('../../services/reglasAcumulacion.service');
const {
  registrarCompra,
  listarCompras,
  obtenerCompraPorId
} = require('../../services/compras.service');

test.describe('Pruebas API - Compras', () => {
  test('debe registrar una compra correctamente', async ({ request }) => {
    const usuarioPayload = {
      tipo_documento: 'CC',
      numero_documento: `90${Date.now()}`,
      nombre: 'Usuario Compra',
      correo: `compra${Date.now()}@mail.com`,
      telefono: '3001234567'
    };

    const usuarioResponse = await crearUsuario(request, usuarioPayload);
    const usuarioBody = await usuarioResponse.json();
    const usuarioId = usuarioBody.data.id;

    await crearReglaAcumulacion(request, {
      nombre: `Regla compra ${Date.now()}`,
      descripcion: 'Regla para compras',
      monto_base: 1000,
      puntos_otorgados: 1,
      estado: true
    });

    const response = await registrarCompra(request, {
      usuario_id: usuarioId,
      valor_compra: 5000,
      origen: 'TIENDA',
      observacion: 'Compra automatizada'
    });

    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.ok).toBe(true);
    expect(body.data).toHaveProperty('compra_id');
    expect(body.data.usuario_id).toBe(usuarioId);
    expect(body.data.puntos_ganados).toBe(5);
  });

  test('debe fallar si el usuario no existe', async ({ request }) => {
    const response = await registrarCompra(request, {
      usuario_id: 999999,
      valor_compra: 5000,
      origen: 'TIENDA'
    });

    const body = await response.json();

    expect(response.status()).toBe(400);
    expect(body.ok).toBe(false);
    expect(body.mensaje).toContain('Usuario no encontrado');
  });

  test('debe listar compras', async ({ request }) => {
    const response = await listarCompras(request);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(Array.isArray(body.data)).toBe(true);
  });

  test('debe obtener una compra por id', async ({ request }) => {
    const usuarioPayload = {
      tipo_documento: 'CC',
      numero_documento: `91${Date.now()}`,
      nombre: 'Usuario Consulta Compra',
      correo: `consultacompra${Date.now()}@mail.com`,
      telefono: '3001234567'
    };

    const usuarioResponse = await crearUsuario(request, usuarioPayload);
    const usuarioBody = await usuarioResponse.json();
    const usuarioId = usuarioBody.data.id;

    await crearReglaAcumulacion(request, {
      nombre: `Regla compra ${Date.now()}`,
      descripcion: 'Regla para consulta compra',
      monto_base: 1000,
      puntos_otorgados: 1,
      estado: true
    });

    const compraResponse = await registrarCompra(request, {
      usuario_id: usuarioId,
      valor_compra: 4000,
      origen: 'WEB',
      observacion: 'Compra para consulta'
    });

    const compraBody = await compraResponse.json();
    const compraId = compraBody.data.compra_id;

    const response = await obtenerCompraPorId(request, compraId);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.data.id).toBe(compraId);
  });
});