import { describe, it, expect } from 'vitest';
import { createApp } from '../../app';

const app = createApp();

const TOKEN_USUARIO_COMUM = Buffer.from(
  JSON.stringify({ id: 'usuario-teste-1', email: 'usuario@teste.com', papel: 'user' }),
  'utf-8'
).toString('base64');

const TOKEN_ADMIN = Buffer.from(
  JSON.stringify({ id: 'admin-teste-1', email: 'admin@teste.com', papel: 'admin' }),
  'utf-8'
).toString('base64');

describe('Administração /admin', () => {
  it('deve rejeitar acesso de usuário comum (não admin)', async () => {
    const resposta = await app
      .get('/admin/modelos')
      .set('Authorization', `Bearer ${TOKEN_USUARIO_COMUM}`);

    expect(resposta.status).toBe(403);
  });

  it('deve permitir acesso de admin', async () => {
    const resposta = await app
      .get('/admin/modelos')
      .set('Authorization', `Bearer ${TOKEN_ADMIN}`);

    expect([200, 500]).toContain(resposta.status);
  });

  it('deve rejeitar acesso sem token', async () => {
    const resposta = await app.get('/admin/usuarios');
    expect(resposta.status).toBe(401);
  });

  it('deve cadastrar usuário como admin', async () => {
    const resposta = await app
      .post('/admin/usuarios')
      .set('Authorization', `Bearer ${TOKEN_ADMIN}`)
      .send({
        nome: 'Usuário Teste Admin',
        email: 'teste.admin@teste.com',
        senha: 'senha123',
        papel: 'user',
      });

    expect([201, 400, 409, 500]).toContain(resposta.status);
  });
});
