import { Router } from 'express';

export const authRouter = Router();

authRouter.post('/cadastro', (_req, res) => {
  res.json({ mensagem: 'Cadastro de usuário' });
});

authRouter.post('/login', (_req, res) => {
  res.json({ mensagem: 'Login de usuário' });
});

authRouter.get('/perfil', (_req, res) => {
  res.json({ mensagem: 'Perfil do usuário' });
});

authRouter.post('/recuperar-senha', (_req, res) => {
  res.json({ mensagem: 'Recuperação de senha' });
});
