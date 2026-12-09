import { Pool } from 'pg';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function executarMigrations() {
  const migrationsDir = path.resolve(__dirname, '../../database/migrations');

  if (!fs.existsSync(migrationsDir)) {
    console.error(`Pasta de migrations não encontrada: ${migrationsDir}`);
    process.exit(1);
  }

  const arquivos = fs
    .readdirSync(migrationsDir)
    .filter((arquivo) => arquivo.endsWith('.sql'))
    .sort();

  if (arquivos.length === 0) {
    console.log('Nenhuma migration encontrada.');
    await pool.end();
    return;
  }

  console.log(`Encontradas ${arquivos.length} migration(s).`);

  for (const arquivo of arquivos) {
    const caminhoArquivo = path.join(migrationsDir, arquivo);
    const sql = fs.readFileSync(caminhoArquivo, 'utf-8');

    try {
      await pool.query(sql);
      console.log(`✓ ${arquivo} executado com sucesso.`);
    } catch (erro) {
      console.error(`✗ Erro ao executar ${arquivo}:`);
      console.error(erro);
      await pool.end();
      process.exit(1);
    }
  }

  console.log('Todas as migrations foram executadas com sucesso.');
  await pool.end();
}

executarMigrations().catch((erro) => {
  console.error('Erro inesperado:', erro);
  process.exit(1);
});
