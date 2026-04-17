// tests/api/usuarios.spec.js
const { test, expect } = require('@playwright/test');
const {
  crearUsuario,
  listarUsuarios,
  obtenerUsuarioPorId,
  obtenerSaldoUsuario,
  cambiarEstadoUsuario
} = require('../../services/usuarios.service');

test.describe('Pruebas API - Usuarios', () => {
  test('debe crear un usuario correctamente', async ({ request }) => {
    const payload = {
      tipo_documento: 'CC',
      numero_documento: `10${Date.now()}`,
      nombre: 'Jaider Test',
      correo: `jaider${Date.now()}@mail.com`,
      telefono: '3001234567'
    };

    const response = await crearUsuario(request, payload);
    const body = await response.json();

    await expect(response.status()).toBe(201);
    await expect(body.ok).toBe(true);
    await expect(body.data).toHaveProperty('id');
    await expect(body.data.nombre).toBe(payload.nombre);
    await expect(body.data.numero_documento).toBe(payload.numero_documento);
  });

  test('debe fallar si faltan campos obligatorios', async ({ request }) => {
    const payload = {
      tipo_documento: 'CC',
      numero_documento: '',
      nombre: ''
    };

    const response = await crearUsuario(request, payload);
    const body = await response.json();

    await expect(response.status()).toBe(400);
    await expect(body.ok).toBe(false);
    await expect(body.mensaje).toContain('obligatorios');
  });

  test('debe listar usuarios', async ({ request }) => {
    const response = await listarUsuarios(request);
    const body = await response.json();

    await expect(response.status()).toBe(200);
    await expect(body.ok).toBe(true);
    await expect(Array.isArray(body.data)).toBe(true);
  });

  test('debe obtener un usuario por id', async ({ request }) => {
    const payload = {
      tipo_documento: 'CC',
      numero_documento: `20${Date.now()}`,
      nombre: 'Usuario Consulta',
      correo: `consulta${Date.now()}@mail.com`,
      telefono: '3001234567'
    };

    const crearResponse = await crearUsuario(request, payload);
    const crearBody = await crearResponse.json();
    const usuarioId = crearBody.data.id;

    const response = await obtenerUsuarioPorId(request, usuarioId);
    const body = await response.json();

    await expect(response.status()).toBe(200);
    await expect(body.ok).toBe(true);
    await expect(body.data.id).toBe(usuarioId);
  });

  test('debe cambiar el estado del usuario', async ({ request }) => {
    const payload = {
      tipo_documento: 'CC',
      numero_documento: `30${Date.now()}`,
      nombre: 'Usuario Estado',
      correo: `estado${Date.now()}@mail.com`,
      telefono: '3001234567'
    };

    const crearResponse = await crearUsuario(request, payload);
    const crearBody = await crearResponse.json();
    const usuarioId = crearBody.data.id;

    const response = await cambiarEstadoUsuario(request, usuarioId, false);
    const body = await response.json();

    await expect(response.status()).toBe(200);
    await expect(body.ok).toBe(true);
    await expect(body.data.estado).toBe(false);
  });

  test('debe obtener el saldo del usuario', async ({ request }) => {
    const payload = {
      tipo_documento: 'CC',
      numero_documento: `40${Date.now()}`,
      nombre: 'Usuario Saldo',
      correo: `saldo${Date.now()}@mail.com`,
      telefono: '3001234567'
    };

    const crearResponse = await crearUsuario(request, payload);
    const crearBody = await crearResponse.json();
    const usuarioId = crearBody.data.id;

    const response = await obtenerSaldoUsuario(request, usuarioId);
    const body = await response.json();

    await expect(response.status()).toBe(200);
    await expect(body.ok).toBe(true);
    await expect(body.data).toHaveProperty('saldo_actual');
  });
});