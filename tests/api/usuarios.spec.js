// tests/api/usuarios.spec.js
const { test, expect } = require('@playwright/test');
const {
  crearUsuario,
  registrarUsuario,
  iniciarSesion,
  listarUsuarios,
  obtenerUsuarioPorId,
  obtenerSaldoUsuario,
  cambiarEstadoUsuario
} = require('../../services/usuarios.service');

test.describe('Pruebas API - Usuarios', () => {
  test('debe registrar un usuario correctamente', async ({ request }) => {
    const payload = {
      tipo_documento: 'CC',
      numero_documento: `50${Date.now()}`,
      nombre: 'Usuario Registro API',
      correo: `registro${Date.now()}@mail.com`,
      telefono: '3001234567',
      contrasena: 'secreta123'
    };

    const response = await registrarUsuario(request, payload);
    const body = await response.json();

    await expect(response.status()).toBe(201);
    await expect(body.ok).toBe(true);
    await expect(body.data).toHaveProperty('id');
    await expect(body.data.correo).toBe(payload.correo);
    await expect(body.data).not.toHaveProperty('contrasena_hash');
  });

  test('debe iniciar sesion con un usuario registrado', async ({ request }) => {
    const payload = {
      tipo_documento: 'CC',
      numero_documento: `60${Date.now()}`,
      nombre: 'Usuario Login API',
      correo: `login${Date.now()}@mail.com`,
      telefono: '3001234567',
      contrasena: 'secreta123'
    };

    const registroResponse = await registrarUsuario(request, payload);
    const registroBody = await registroResponse.json();

    await expect(registroResponse.status()).toBe(201);
    await expect(registroBody.ok).toBe(true);

    const response = await iniciarSesion(request, {
      correo: payload.correo,
      contrasena: payload.contrasena
    });
    const body = await response.json();

    await expect(response.status()).toBe(200);
    await expect(body.ok).toBe(true);
    await expect(body.data.usuario.correo).toBe(payload.correo);
    await expect(body.data.usuario).not.toHaveProperty('contrasena_hash');
    await expect(typeof body.data.token).toBe('string');
  });

  test('debe fallar el inicio de sesion con credenciales invalidas', async ({ request }) => {
    const response = await iniciarSesion(request, {
      correo: `noexiste${Date.now()}@mail.com`,
      contrasena: 'incorrecta'
    });
    const body = await response.json();

    await expect(response.status()).toBe(401);
    await expect(body.ok).toBe(false);
    await expect(body.mensaje).toBe('Credenciales invalidas');
  });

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
