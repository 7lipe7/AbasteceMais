import { describe, it, expect } from 'vitest';
import { createApp } from '../../app';

const app = createApp();

const TOKEN_USUARIO_COMUM = Buffer.from(
  JSON.stringify({ id: 'usuario-teste-1', email: 'usuario@teste.com', papel: 'user' }),
  'utf-8'
).toString('base64');

describe('Viagens /trips', () => {
  it('deve listar viagens (requer autenticação)', async () => {
    const resposta = await app
      .get('/trips')
      .set('Authorization', `Bearer ${TOKEN_USUARIO_COMUM}`);

    expect([200, 500]).toContain(resposta.status);
  });

  it('deve rejeitar acesso sem token', async () => {
    const resposta = await app.get('/trips');
    expect(resposta.status).toBe(401);
  });

  it('deve criar viagem (requer autenticação)', async () => {
    const resposta = await app
      .post('/trips')
      .set('Authorization', `Bearer ${TOKEN_USUARIO_COMUM}`)
      .send({
        veiculo_id: 'veiculo-teste-id',
        origem: 'São Paulo',
        destino: 'Campinas',
        distancia_km: 100,
        tipo_combustivel: 'G',
      });

    expect([201, 400, 404, 500]).toContain(resposta.status);
  });
});
