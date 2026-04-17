const { test, expect } = require('@playwright/test');
const {
  crearReglaAcumulacion,
  listarReglasAcumulacion,
  obtenerReglaAcumulacionPorId,
  actualizarReglaAcumulacion,
  cambiarEstadoReglaAcumulacion
} = require('../../services/reglasAcumulacion.service');

test.describe('Pruebas API - Reglas de acumulación', () => {
  test('debe crear una regla correctamente', async ({ request }) => {
    const payload = {
      nombre: `Regla ${Date.now()}`,
      descripcion: 'Regla de prueba',
      monto_base: 1000,
      puntos_otorgados: 1,
      estado: true
    };

    const response = await crearReglaAcumulacion(request, payload);
    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.ok).toBe(true);
    expect(body.data.nombre).toBe(payload.nombre);
  });

  test('debe fallar si faltan campos obligatorios', async ({ request }) => {
    const response = await crearReglaAcumulacion(request, {
      nombre: '',
      monto_base: '',
      puntos_otorgados: ''
    });

    const body = await response.json();

    expect(response.status()).toBe(400);
    expect(body.ok).toBe(false);
    expect(body.mensaje).toContain('obligatorios');
  });

  test('debe listar reglas', async ({ request }) => {
    const response = await listarReglasAcumulacion(request);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(Array.isArray(body.data)).toBe(true);
  });

  test('debe obtener una regla por id', async ({ request }) => {
    const crearResponse = await crearReglaAcumulacion(request, {
      nombre: `Regla ${Date.now()}`,
      descripcion: 'Consulta',
      monto_base: 2000,
      puntos_otorgados: 2,
      estado: true
    });

    const crearBody = await crearResponse.json();
    const reglaId = crearBody.data.id;

    const response = await obtenerReglaAcumulacionPorId(request, reglaId);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.data.id).toBe(reglaId);
  });

  test('debe actualizar una regla', async ({ request }) => {
    const crearResponse = await crearReglaAcumulacion(request, {
      nombre: `Regla ${Date.now()}`,
      descripcion: 'Original',
      monto_base: 1000,
      puntos_otorgados: 1,
      estado: true
    });

    const crearBody = await crearResponse.json();
    const reglaId = crearBody.data.id;

    const response = await actualizarReglaAcumulacion(request, reglaId, {
      nombre: 'Regla actualizada',
      descripcion: 'Actualizada',
      monto_base: 3000,
      puntos_otorgados: 3,
      estado: true
    });

    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.data.nombre).toBe('Regla actualizada');
  });

  test('debe cambiar el estado de una regla', async ({ request }) => {
    const crearResponse = await crearReglaAcumulacion(request, {
      nombre: `Regla ${Date.now()}`,
      descripcion: 'Estado',
      monto_base: 1000,
      puntos_otorgados: 1,
      estado: true
    });

    const crearBody = await crearResponse.json();
    const reglaId = crearBody.data.id;

    const response = await cambiarEstadoReglaAcumulacion(request, reglaId, false);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.data.estado).toBe(false);
  });
});