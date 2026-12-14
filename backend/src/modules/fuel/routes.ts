import { Router, type Request, type Response, type NextFunction } from 'express';
import { Pool } from 'pg';
import { validar, schemaPrecoCombustivel, schemaComparacao } from './schema';
import { FuelController } from './controller';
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

export function criarFuelRouter(pool: Pool) {
  const router = Router();
  const fuelController = new FuelController(pool);

  router.use(autenticarToken);

  router.get('/precos', async (req, res, next) => {
    try {
      const usuarioId = req.usuario?.id;
      if (!usuarioId) {
        return next(dadoInvalido('Usuário não autenticado'));
      }

      const precos = await fuelController.listarPrecos(usuarioId);
      res.json({ precos });
    } catch (erro) {
      next(erro);
    }
  });

  router.post('/precos', async (req, res, next) => {
    try {
      const erros = validar(req.body, schemaPrecoCombustivel);
      if (erros.length > 0) {
        return next(dadoInvalido(erros.join(', ')));
      }

      const usuarioId = req.usuario?.id;
      if (!usuarioId) {
        return next(dadoInvalido('Usuário não autenticado'));
      }

      const preco = await fuelController.cadastrarPreco(usuarioId, req.body);
      res.status(201).json(preco);
    } catch (erro) {
      next(erro);
    }
  });

  router.post('/comparar', async (req, res, next) => {
    try {
      const erros = validar(req.body, schemaComparacao);
      if (erros.length > 0) {
        return next(dadoInvalido(erros.join(', ')));
      }

      const usuarioId = req.usuario?.id;
      if (!usuarioId) {
        return next(dadoInvalido('Usuário não autenticado'));
      }

      const resultado = await fuelController.compararCombustiveis(usuarioId, req.body);
      res.json(resultado);
    } catch (erro) {
      next(erro);
    }
  });

  router.get('/preco-equilibrio/:veiculo_id', async (req, res, next) => {
    try {
      const usuarioId = req.usuario?.id;
      if (!usuarioId) {
        return next(dadoInvalido('Usuário não autenticado'));
      }

      const resultado = await fuelController.precoEquilibrioEtanol(usuarioId, req.params.veiculo_id);
      res.json(resultado);
    } catch (erro) {
      next(erro);
    }
  });

  return router;
}
