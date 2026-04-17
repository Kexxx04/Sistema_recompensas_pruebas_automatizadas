const { test, expect } = require('@playwright/test');
const {
  crearReglaRedencion,
  listarReglasRedencion,
  obtenerReglaRedencionPorId,
  actualizarReglaRedencion,
  cambiarEstadoReglaRedencion
} = require('../../services/reglasRedencion.service');

test.describe('Pruebas API - Reglas de redención', () => {
  test('debe crear una regla correctamente', async ({ request }) => {
    const payload = {
      nombre: `Redención ${Date.now()}`,
      descripcion: 'Regla de redención de prueba',
      puntos_requeridos: 100,
      valor_equivalente: 10000,
      estado: true
    };

    const response = await crearReglaRedencion(request, payload);
    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.ok).toBe(true);
    expect(body.data.nombre).toBe(payload.nombre);
  });

  test('debe listar reglas', async ({ request }) => {
    const response = await listarReglasRedencion(request);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(Array.isArray(body.data)).toBe(true);
  });

  test('debe obtener una regla por id', async ({ request }) => {
    const crearResponse = await crearReglaRedencion(request, {
      nombre: `Redención ${Date.now()}`,
      descripcion: 'Consulta',
      puntos_requeridos: 150,
      valor_equivalente: 15000,
      estado: true
    });

    const crearBody = await crearResponse.json();
    const reglaId = crearBody.data.id;

    const response = await obtenerReglaRedencionPorId(request, reglaId);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.data.id).toBe(reglaId);
  });

  test('debe actualizar una regla', async ({ request }) => {
    const crearResponse = await crearReglaRedencion(request, {
      nombre: `Redención ${Date.now()}`,
      descripcion: 'Original',
      puntos_requeridos: 100,
      valor_equivalente: 10000,
      estado: true
    });

    const crearBody = await crearResponse.json();
    const reglaId = crearBody.data.id;

    const response = await actualizarReglaRedencion(request, reglaId, {
      nombre: 'Redención actualizada',
      descripcion: 'Actualizada',
      puntos_requeridos: 200,
      valor_equivalente: 20000,
      estado: true
    });

    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.data.nombre).toBe('Redención actualizada');
  });

  test('debe cambiar el estado de una regla', async ({ request }) => {
    const crearResponse = await crearReglaRedencion(request, {
      nombre: `Redención ${Date.now()}`,
      descripcion: 'Estado',
      puntos_requeridos: 100,
      valor_equivalente: 10000,
      estado: true
    });

    const crearBody = await crearResponse.json();
    const reglaId = crearBody.data.id;

    const response = await cambiarEstadoReglaRedencion(request, reglaId, false);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.data.estado).toBe(false);
  });
});