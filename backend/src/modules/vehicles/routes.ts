import { Router, type Request, type Response, type NextFunction } from 'express';
import { Pool } from 'pg';
import { validar, schemaCadastroVeiculo, schemaAtualizacaoVeiculo } from './schema';
import { VehiclesController } from './controller';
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

export function criarVehiclesRouter(pool: Pool) {
  const router = Router();
  const vehiclesController = new VehiclesController(pool);

  router.use(autenticarToken);

  router.get('/', async (req, res, next) => {
    try {
      const usuarioId = req.usuario?.id;
      if (!usuarioId) {
        return next(dadoInvalido('Usuário não autenticado'));
      }

      const veiculos = await vehiclesController.listar(usuarioId);
      res.json({ veiculos });
    } catch (erro) {
      next(erro);
    }
  });

  router.post('/', async (req, res, next) => {
    try {
      const erros = validar(req.body, schemaCadastroVeiculo);
      if (erros.length > 0) {
        return next(dadoInvalido(erros.join(', ')));
      }

      const usuarioId = req.usuario?.id;
      if (!usuarioId) {
        return next(dadoInvalido('Usuário não autenticado'));
      }

      const veiculo = await vehiclesController.cadastrar(usuarioId, req.body);
      res.status(201).json(veiculo);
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

      const veiculo = await vehiclesController.obterPorId(usuarioId, req.params.id);
      res.json(veiculo);
    } catch (erro) {
      next(erro);
    }
  });

  router.patch('/:id', async (req, res, next) => {
    try {
      const erros = validar(req.body, schemaAtualizacaoVeiculo);
      if (erros.length > 0) {
        return next(dadoInvalido(erros.join(', ')));
      }

      const usuarioId = req.usuario?.id;
      if (!usuarioId) {
        return next(dadoInvalido('Usuário não autenticado'));
      }

      const veiculo = await vehiclesController.atualizar(usuarioId, req.params.id, req.body);
      res.json(veiculo);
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

      const resultado = await vehiclesController.excluir(usuarioId, req.params.id);
      res.json(resultado);
    } catch (erro) {
      next(erro);
    }
  });

  return router;
}
