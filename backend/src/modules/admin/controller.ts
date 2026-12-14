import { Pool } from 'pg';
import bcrypt from 'bcryptjs';
import { dadoInvalido, naoEncontrado, conflito } from '../../lib/httpError';

export class AdminController {
  constructor(private pool: Pool) {}

  async listarModelos() {
    const resultado = await this.pool.query(
      `SELECT id, marca, modelo, versao, motor, ano, tipo_combustivel,
              categoria, classificacao_pbe, transmissao, direcao_assistida,
              ar_condicionado, inmetr_code, criado_em
       FROM vehicle_models
       ORDER BY marca, modelo, ano DESC`,
    );
    return resultado.rows;
  }

  async atualizarModelo(modeloId: string, dados: Record<string, unknown>) {
    const existe = await this.pool.query(
      'SELECT id FROM vehicle_models WHERE id = $1',
      [modeloId],
    );
    if (existe.rowCount ?? 0 === 0) {
      throw naoEncontrado('Modelo de veículo não encontrado');
    }

    const campos: string[] = [];
    const valores: unknown[] = [];
    let contador = 1;

    const permitidos = [
      'marca', 'modelo', 'versao', 'motor', 'ano', 'tipo_combustivel',
      'categoria', 'classificacao_pbe', 'transmissao', 'direcao_assistida',
      'ar_condicionado', 'inmetr_code',
    ];

    for (const campo of permitidos) {
      if (dados[campo] !== undefined) {
        campos.push(`${campo} = $${contador++}`);
        valores.push(dados[campo]);
      }
    }

    if (campos.length === 0) {
      throw dadoInvalido('Nenhum campo para atualizar');
    }

    valores.push(modeloId);

    const resultado = await this.pool.query(
      `UPDATE vehicle_models
       SET ${campos.join(', ')}
       WHERE id = $${contador}
       RETURNING id, marca, modelo, versao, motor, ano, tipo_combustivel`,
      valores,
    );

    return resultado.rows[0];
  }

  async excluirModelo(modeloId: string) {
    const resultado = await this.pool.query(
      'DELETE FROM vehicle_models WHERE id = $1 RETURNING id',
      [modeloId],
    );

    if (resultado.rowCount ?? 0 === 0) {
      throw naoEncontrado('Modelo de veículo não encontrado');
    }

    return { mensagem: 'Modelo excluído com sucesso' };
  }

  async listarPrecos() {
    const resultado = await this.pool.query(
      `SELECT id, user_id, tipo_combustivel, preco_por_litro, nome_posto,
              registrado_em, source
       FROM fuel_prices
       ORDER BY tipo_combustivel, registrado_em DESC`,
    );
    return resultado.rows;
  }

  async cadastrarPreco(dados: {
    user_id?: string;
    tipo_combustivel: string;
    preco_por_litro: number;
    nome_posto?: string;
    source?: string;
  }) {
    const { user_id, tipo_combustivel, preco_por_litro, nome_posto, source } = dados;

    const resultado = await this.pool.query(
      `INSERT INTO fuel_prices (user_id, tipo_combustivel, preco_por_litro, nome_posto, source)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, user_id, tipo_combustivel, preco_por_litro, nome_posto, registrado_em, source`,
      [user_id, tipo_combustivel, preco_por_litro, nome_posto, source],
    );

    return resultado.rows[0];
  }

  async listarUsuarios() {
    const resultado = await this.pool.query(
      `SELECT id, nome, email, papel, criado_em, atualizado_em
       FROM users
       ORDER BY criado_em DESC`,
    );
    return resultado.rows;
  }

  async criarUsuario(dados: { nome: string; email: string; senha: string; papel?: string }) {
    const { nome, email, senha, papel = 'user' } = dados;

    const existente = await this.pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email],
    );
    if (existente.rowCount ?? 0 > 0) {
      throw conflito('E-mail já cadastrado');
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const resultado = await this.pool.query(
      `INSERT INTO users (nome, email, senha_hash, papel)
       VALUES ($1, $2, $3, $4)
       RETURNING id, nome, email, papel, criado_em`,
      [nome, email, senhaHash, papel],
    );

    return resultado.rows[0];
  }

  async excluirUsuario(usuarioId: string) {
    const resultado = await this.pool.query(
      'DELETE FROM users WHERE id = $1 RETURNING id',
      [usuarioId],
    );

    if (resultado.rowCount ?? 0 === 0) {
      throw naoEncontrado('Usuário não encontrado');
    }

    return { mensagem: 'Usuário excluído com sucesso' };
  }
}
