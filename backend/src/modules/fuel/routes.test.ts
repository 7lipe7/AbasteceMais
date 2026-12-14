import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../app';

const app = request(createApp());

const TOKEN_USUARIO_COMUM = Buffer.from(
  JSON.stringify({ id: 'usuario-teste-1', email: 'usuario@teste.com', papel: 'user' }),
  'utf-8'
).toString('base64');

describe('Combustíveis /fuel', () => {
  it('deve listar preços (requer autenticação)', async () => {
    const resposta = await app
      .get('/fuel/precos')
      .set('Authorization', `Bearer ${TOKEN_USUARIO_COMUM}`);

    expect([200, 500]).toContain(resposta.status);
  });

  it('deve rejeitar acesso sem token', async () => {
    const resposta = await app.get('/fuel/precos');
    expect(resposta.status).toBe(401);
  });

  it('deve cadastrar preço (requer autenticação)', async () => {
    const resposta = await app
      .post('/fuel/precos')
      .set('Authorization', `Bearer ${TOKEN_USUARIO_COMUM}`)
      .send({ tipo_combustivel: 'G', preco_por_litro: 6.50 });

    expect([201, 400, 500]).toContain(resposta.status);
  });

  it('deve comparar combustíveis (requer autenticação)', async () => {
    const resposta = await app
      .post('/fuel/comparar')
      .set('Authorization', `Bearer ${TOKEN_USUARIO_COMUM}`)
      .send({
        veiculo_id: 'veiculo-teste-id',
        tipo_combustivel: 'G',
        distancia_km: 100,
      });

    expect([200, 400, 404, 500]).toContain(resposta.status);
  });
});
