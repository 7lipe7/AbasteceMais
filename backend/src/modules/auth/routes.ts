import { Router, type Request, type Response, type NextFunction } from 'express';
import { Pool } from 'pg';
import { validar, schemaCadastro, schemaLogin } from './schema';
import { AuthController } from './controller';
import { dadoInvalido, HttpError } from '../../lib/httpError';

declare global {
  namespace Express {
    interface Request {
      usuario?: { id: string; email: string; papel: string };
    }
  }
}

export function autenticarToken(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  const authHeader = req.headers['authorization'];
  const token = authHeader?.split(' ')[1];

  if (!token) {
    return next(new HttpError(401, 'Token de acesso não fornecido'));
  }

  try {
    const payload = JSON.parse(Buffer.from(token, 'base64').toString('utf-8'));
    req.usuario = payload;
    next();
  } catch {
    return next(new HttpError(403, 'Token inválido ou expirado'));
  }
}

export function criarAuthRouter(pool: Pool) {
  const router = Router();
  const authController = new AuthController(pool);

  router.post('/cadastro', async (req, res, next) => {
    try {
      const erros = validar(req.body, schemaCadastro);
      if (erros.length > 0) {
        return next(dadoInvalido(erros.join(', ')));
      }

      const resultado = await authController.cadastrar(req.body);
      res.status(201).json(resultado);
    } catch (erro) {
      next(erro);
    }
  });

  router.post('/login', async (req, res, next) => {
    try {
      const erros = validar(req.body, schemaLogin);
      if (erros.length > 0) {
        return next(dadoInvalido(erros.join(', ')));
      }

      const resultado = await authController.login(req.body);
      res.json(resultado);
    } catch (erro) {
      next(erro);
    }
  });

  router.post('/recuperar-senha', async (req, res, next) => {
    try {
      const { email } = req.body;
      if (!email || typeof email !== 'string') {
        return next(dadoInvalido('E-mail é obrigatório'));
      }

      const resultado = await authController.recuperarSenha(email);
      res.json(resultado);
    } catch (erro) {
      next(erro);
    }
  });

  router.get('/perfil', autenticarToken, async (req, res, next) => {
    try {
      const usuarioId = req.usuario?.id;
      if (!usuarioId) {
        return next(dadoInvalido('Usuário não autenticado'));
      }

      const perfil = await authController.obterPerfil(usuarioId);
      res.json({ usuario: perfil });
    } catch (erro) {
      next(erro);
    }
  });

  return router;
}
