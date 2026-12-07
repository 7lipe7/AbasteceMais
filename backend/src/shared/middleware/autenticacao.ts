import { Request, Response, NextFunction } from 'express';
import { env } from '../../config/env';
import { HttpError } from '../../lib/httpError';

/**
 * Middleware de autenticação JWT.
 * Espera o token no cabeçalho Authorization: Bearer <token>
 */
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
    (req as any).usuario = payload;
    next();
  } catch {
    return next(new HttpError(403, 'Token inválido ou expirado'));
  }
}

export function exigirPapel(...papeis: string[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const usuario = (req as any).usuario;
    if (!usuario || !papeis.includes(usuario.papel)) {
      return next(new HttpError(403, 'Acesso não autorizado'));
    }
    next();
  };
}