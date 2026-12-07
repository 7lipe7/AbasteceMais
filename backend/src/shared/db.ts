import { Pool } from 'pg';
import { env } from '../config/env';

export const pool = new Pool({
  connectionString: env.databaseUrl,
});

export async function consultar(texto: string, parametros?: unknown[]) {
  const inicio = Date.now();
  const resultado = await pool.query(texto, parametros);
  const duracao = Date.now() - inicio;
  console.log('Consulta executada', { texto, duracao, linhas: resultado.rowCount });
  return resultado;
}

export async function conectar() {
  return pool.connect();
}