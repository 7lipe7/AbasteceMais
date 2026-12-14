import { Router, type Request, type Response, type NextFunction } from 'express';
import { Pool } from 'pg';
import { validar, schemaCriarViagem } from './schema';
import { TripsController } from './controller';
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

export function criarTripsRouter(pool: Pool) {
  const router = Router();
  const tripsController = new TripsController(pool);

  router.use(autenticarToken);

  router.get('/', async (req, res, next) => {
    try {
      const usuarioId = req.usuario?.id;
      if (!usuarioId) {
        return next(dadoInvalido('Usuário não autenticado'));
      }

      const viagens = await tripsController.listar(usuarioId);
      res.json({ viagens });
    } catch (erro) {
      next(erro);
    }
  });

  router.post('/', async (req, res, next) => {
    try {
      const erros = validar(req.body, schemaCriarViagem);
      if (erros.length > 0) {
        return next(dadoInvalido(erros.join(', ')));
      }

      const usuarioId = req.usuario?.id;
      if (!usuarioId) {
        return next(dadoInvalido('Usuário não autenticado'));
      }

      const viagem = await tripsController.criar(usuarioId, req.body);
      res.status(201).json(viagem);
    } catch (erro) {
      next(erro);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const usuarioId = req.usuario?.id;
      if (!usuarioId) {
        return next(dadoInvalido('Usuário não autenticado'));
      }

      const viagem = await tripsController.obterPorId(usuarioId, req.params.id);
      res.json(viagem);
    } catch (erro) {
      next(erro);
    }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      const usuarioId = req.usuario?.id;
      if (!usuarioId) {
        return next(dadoInvalido('Usuário não autenticado'));
      }

      const resultado = await tripsController.excluir(usuarioId, req.params.id);
      res.json(resultado);
    } catch (erro) {
      next(erro);
    }
  });

  return router;
}
