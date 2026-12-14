import { Router, type Request, type Response, type NextFunction } from 'express';
import { Pool } from 'pg';
import { validar, schemaAtualizarModelo, schemaCadastrarPreco, schemaCriarUsuario } from './schema';
import { AdminController } from './controller';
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

export function exigirAdmin(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  const usuario = req.usuario;
  if (!usuario || usuario.papel !== 'admin') {
    return next(new HttpError(403, 'Acesso restrito a administradores'));
  }
  next();
}

export function criarAdminRouter(pool: Pool) {
  const router = Router();
  const adminController = new AdminController(pool);

  router.use(autenticarToken, exigirAdmin);

  // --- Modelos de veículo ---
  router.get('/modelos', async (_req, res, next) => {
    try {
      const modelos = await adminController.listarModelos();
      res.json({ modelos });
    } catch (erro) {
      next(erro);
    }
  });

  router.patch('/modelos/:id', async (req, res, next) => {
    try {
      const erros = validar(req.body, schemaAtualizarModelo);
      if (erros.length > 0) {
        return next(dadoInvalido(erros.join(', ')));
      }

      const modelo = await adminController.atualizarModelo(req.params.id, req.body);
      res.json(modelo);
    } catch (erro) {
      next(erro);
    }
  });

  router.delete('/modelos/:id', async (req, res, next) => {
    try {
      const resultado = await adminController.excluirModelo(req.params.id);
      res.json(resultado);
    } catch (erro) {
      next(erro);
    }
  });

  // --- Preços de combustível ---
  router.get('/precos', async (_req, res, next) => {
    try {
      const precos = await adminController.listarPrecos();
      res.json({ precos });
    } catch (erro) {
      next(erro);
    }
  });

  router.post('/precos', async (req, res, next) => {
    try {
      const erros = validar(req.body, schemaCadastrarPreco);
      if (erros.length > 0) {
        return next(dadoInvalido(erros.join(', ')));
      }

      const preco = await adminController.cadastrarPreco(req.body);
      res.status(201).json(preco);
    } catch (erro) {
      next(erro);
    }
  });

  // --- Usuários ---
  router.get('/usuarios', async (_req, res, next) => {
    try {
      const usuarios = await adminController.listarUsuarios();
      res.json({ usuarios });
    } catch (erro) {
      next(erro);
    }
  });

  router.post('/usuarios', async (req, res, next) => {
    try {
      const erros = validar(req.body, schemaCriarUsuario);
      if (erros.length > 0) {
        return next(dadoInvalido(erros.join(', ')));
      }

      const usuario = await adminController.criarUsuario(req.body);
      res.status(201).json(usuario);
    } catch (erro) {
      next(erro);
    }
  });

  router.delete('/usuarios/:id', async (req, res, next) => {
    try {
      const resultado = await adminController.excluirUsuario(req.params.id);
      res.json(resultado);
    } catch (erro) {
      next(erro);
    }
  });

  return router;
}
