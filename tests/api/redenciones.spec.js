const { test, expect } = require('@playwright/test');
const { crearUsuario } = require('../../services/usuarios.service');
const { crearReglaAcumulacion } = require('../../services/reglasAcumulacion.service');
const { registrarCompra } = require('../../services/compras.service');
const { crearReglaRedencion } = require('../../services/reglasRedencion.service');
const {
  registrarRedencion,
  listarRedenciones,
  obtenerRedencionPorId
} = require('../../services/redenciones.service');

test.describe('Pruebas API - Redenciones', () => {
  test('debe registrar una redención correctamente', async ({ request }) => {
    const usuarioResponse = await crearUsuario(request, {
      tipo_documento: 'CC',
      numero_documento: `92${Date.now()}`,
      nombre: 'Usuario Redención',
      correo: `redencion${Date.now()}@mail.com`,
      telefono: '3001234567'
    });

    const usuarioBody = await usuarioResponse.json();
    const usuarioId = usuarioBody.data.id;

    await crearReglaAcumulacion(request, {
      nombre: `Regla acum ${Date.now()}`,
      descripcion: 'Acum para redención',
      monto_base: 1000,
      puntos_otorgados: 1,
      estado: true
    });

    await registrarCompra(request, {
      usuario_id: usuarioId,
      valor_compra: 120000,
      origen: 'TIENDA',
      observacion: 'Compra para ganar puntos'
    });

    const reglaRedencionResponse = await crearReglaRedencion(request, {
      nombre: `Regla red ${Date.now()}`,
      descripcion: 'Redención básica',
      puntos_requeridos: 100,
      valor_equivalente: 10000,
      estado: true
    });

    const reglaRedencionBody = await reglaRedencionResponse.json();
    const reglaRedencionId = reglaRedencionBody.data.id;

    const response = await registrarRedencion(request, {
      usuario_id: usuarioId,
      regla_redencion_id: reglaRedencionId,
      observacion: 'Redención automatizada'
    });

    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.ok).toBe(true);
    expect(body.data).toHaveProperty('redencion_id');
    expect(body.data.usuario_id).toBe(usuarioId);
    expect(body.data.regla_redencion_id).toBe(reglaRedencionId);
  });

  test('debe fallar si el usuario no tiene puntos suficientes', async ({ request }) => {
    const usuarioResponse = await crearUsuario(request, {
      tipo_documento: 'CC',
      numero_documento: `93${Date.now()}`,
      nombre: 'Usuario sin puntos',
      correo: `sinpuntos${Date.now()}@mail.com`,
      telefono: '3001234567'
    });

    const usuarioBody = await usuarioResponse.json();
    const usuarioId = usuarioBody.data.id;

    const reglaRedencionResponse = await crearReglaRedencion(request, {
      nombre: `Regla red ${Date.now()}`,
      descripcion: 'Redención sin saldo',
      puntos_requeridos: 100,
      valor_equivalente: 10000,
      estado: true
    });

    const reglaRedencionBody = await reglaRedencionResponse.json();
    const reglaRedencionId = reglaRedencionBody.data.id;

    const response = await registrarRedencion(request, {
      usuario_id: usuarioId,
      regla_redencion_id: reglaRedencionId,
      observacion: 'Debe fallar'
    });

    const body = await response.json();

    expect(response.status()).toBe(400);
    expect(body.ok).toBe(false);
  });

  test('debe listar redenciones', async ({ request }) => {
    const response = await listarRedenciones(request);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(Array.isArray(body.data)).toBe(true);
  });

  test('debe obtener una redención por id', async ({ request }) => {
    const usuarioResponse = await crearUsuario(request, {
      tipo_documento: 'CC',
      numero_documento: `94${Date.now()}`,
      nombre: 'Usuario consulta redención',
      correo: `consultared${Date.now()}@mail.com`,
      telefono: '3001234567'
    });

    const usuarioBody = await usuarioResponse.json();
    const usuarioId = usuarioBody.data.id;

    await crearReglaAcumulacion(request, {
      nombre: `Regla acum ${Date.now()}`,
      descripcion: 'Acum consulta',
      monto_base: 1000,
      puntos_otorgados: 1,
      estado: true
    });

    await registrarCompra(request, {
      usuario_id: usuarioId,
      valor_compra: 150000,
      origen: 'WEB',
      observacion: 'Compra para consulta'
    });

    const reglaRedencionResponse = await crearReglaRedencion(request, {
      nombre: `Regla red ${Date.now()}`,
      descripcion: 'Consulta',
      puntos_requeridos: 100,
      valor_equivalente: 10000,
      estado: true
    });

    const reglaRedencionBody = await reglaRedencionResponse.json();
    const reglaRedencionId = reglaRedencionBody.data.id;

    const redencionResponse = await registrarRedencion(request, {
      usuario_id: usuarioId,
      regla_redencion_id: reglaRedencionId,
      observacion: 'Redención para consulta'
    });

    const redencionBody = await redencionResponse.json();
    const redencionId = redencionBody.data.redencion_id;

    const response = await obtenerRedencionPorId(request, redencionId);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.data.id).toBe(redencionId);
  });
});