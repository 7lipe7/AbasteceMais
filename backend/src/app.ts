import express from 'express';
import type { ErrorRequestHandler } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env';
import { HttpError, naoEncontrado } from './lib/httpError';
import { healthRouter } from './routes/health';
import { pool } from './shared/db';
import { criarAuthRouter } from './modules/auth/routes';
import { criarVehiclesRouter } from './modules/vehicles/routes';
import { criarFuelRouter } from './modules/fuel/routes';
import { criarTripsRouter } from './modules/trips/routes';
import { criarAdminRouter } from './modules/admin/routes';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.corsOrigin }));
  app.use(express.json());

  app.use('/vehicles', criarVehiclesRouter(pool));
  app.use('/fuel', criarFuelRouter(pool));
  app.use('/trips', criarTripsRouter(pool));
  app.use('/admin', criarAdminRouter(pool));

  app.use('/health', healthRouter);
  app.use('/auth', criarAuthRouter(pool));

  app.use((_req, _res, next) => {
    next(naoEncontrado('Rota não encontrada'));
  });

  const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err instanceof HttpError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    console.error(err);
    res.status(500).json({ error: 'Erro interno do servidor' });
  };
  app.use(errorHandler);

  return app;
}
