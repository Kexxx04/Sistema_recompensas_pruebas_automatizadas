const { test, expect } = require('@playwright/test');
const { crearUsuario } = require('../services/usuarios.service');
const { crearReglaAcumulacion } = require('../services/reglasAcumulacion.service');
const { registrarCompra } = require('../services/compras.service');
const {
  listarMovimientos,
  obtenerMovimientoPorId,
  listarMovimientosPorUsuario
} = require('../services/movimientos.service');

test.describe('Pruebas API - Movimientos', () => {
  test('debe listar movimientos', async ({ request }) => {
    const response = await listarMovimientos(request);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(Array.isArray(body.data)).toBe(true);
  });

  test('debe obtener movimientos por usuario', async ({ request }) => {
    const usuarioResponse = await crearUsuario(request, {
      tipo_documento: 'CC',
      numero_documento: `95${Date.now()}`,
      nombre: 'Usuario movimientos',
      correo: `movimientos${Date.now()}@mail.com`,
      telefono: '3001234567'
    });

    const usuarioBody = await usuarioResponse.json();
    const usuarioId = usuarioBody.data.id;

    await crearReglaAcumulacion(request, {
      nombre: `Regla mov ${Date.now()}`,
      descripcion: 'Movimientos',
      monto_base: 1000,
      puntos_otorgados: 1,
      estado: true
    });

    await registrarCompra(request, {
      usuario_id: usuarioId,
      valor_compra: 5000,
      origen: 'TIENDA',
      observacion: 'Generar movimiento'
    });

    const response = await listarMovimientosPorUsuario(request, usuarioId);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);
  });

  test('debe obtener un movimiento por id', async ({ request }) => {
    const usuarioResponse = await crearUsuario(request, {
      tipo_documento: 'CC',
      numero_documento: `96${Date.now()}`,
      nombre: 'Usuario detalle movimiento',
      correo: `detallemov${Date.now()}@mail.com`,
      telefono: '3001234567'
    });

    const usuarioBody = await usuarioResponse.json();
    const usuarioId = usuarioBody.data.id;

    await crearReglaAcumulacion(request, {
      nombre: `Regla mov ${Date.now()}`,
      descripcion: 'Detalle movimiento',
      monto_base: 1000,
      puntos_otorgados: 1,
      estado: true
    });

    await registrarCompra(request, {
      usuario_id: usuarioId,
      valor_compra: 6000,
      origen: 'WEB',
      observacion: 'Generar detalle movimiento'
    });

    const listaResponse = await listarMovimientosPorUsuario(request, usuarioId);
    const listaBody = await listaResponse.json();
    const movimientoId = listaBody.data[0].id;

    const response = await obtenerMovimientoPorId(request, movimientoId);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.data.id).toBe(movimientoId);
  });
});