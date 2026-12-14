import { Pool } from 'pg';
import { dadoInvalido, naoEncontrado } from '../../lib/httpError';

export class VehiclesController {
  constructor(private pool: Pool) {}

  async listar(usuarioId: string) {
    const resultado = await this.pool.query(
      `SELECT uv.id, uv.apelido, uv.placa, uv.eh_padrao, uv.criado_em, uv.atualizado_em,
              vm.id as modelo_id, vm.marca, vm.modelo, vm.versao, vm.motor, vm.ano,
              vm.tipo_combustivel, vm.categoria, vm.classificacao_pbe
       FROM user_vehicles uv
       JOIN vehicle_models vm ON uv.vehicle_model_id = vm.id
       WHERE uv.user_id = $1
       ORDER BY uv.eh_padrao DESC, uv.criado_em DESC`,
      [usuarioId],
    );
    return resultado.rows;
  }

  async cadastrar(usuarioId: string, dados: { vehicle_model_id: string; apelido?: string; placa?: string; eh_padrao?: boolean }) {
    const { vehicle_model_id, apelido, placa, eh_padrao = false } = dados;

    const modeloExiste = await this.pool.query(
      'SELECT id FROM vehicle_models WHERE id = $1',
      [vehicle_model_id],
    );
    if (modeloExiste.rowCount ?? 0 === 0) {
      throw dadoInvalido('Modelo de veículo não encontrado');
    }

    if (eh_padrao) {
      await this.pool.query(
        'UPDATE user_vehicles SET eh_padrao = FALSE WHERE user_id = $1',
        [usuarioId],
      );
    }

    const resultado = await this.pool.query(
      `INSERT INTO user_vehicles (user_id, vehicle_model_id, apelido, placa, eh_padrao)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, vehicle_model_id, apelido, placa, eh_padrao, criado_em, atualizado_em`,
      [usuarioId, vehicle_model_id, apelido, placa, eh_padrao],
    );

    return resultado.rows[0];
  }

  async obterPorId(usuarioId: string, veiculoId: string) {
    const resultado = await this.pool.query(
      `SELECT uv.id, uv.apelido, uv.placa, uv.eh_padrao, uv.criado_em, uv.atualizado_em,
              vm.id as modelo_id, vm.marca, vm.modelo, vm.versao, vm.motor, vm.ano,
              vm.tipo_combustivel, vm.categoria, vm.classificacao_pbe
       FROM user_vehicles uv
       JOIN vehicle_models vm ON uv.vehicle_model_id = vm.id
       WHERE uv.id = $1 AND uv.user_id = $2`,
      [veiculoId, usuarioId],
    );

    if (resultado.rowCount ?? 0 === 0) {
      throw naoEncontrado('Veículo não encontrado');
    }

    return resultado.rows[0];
  }

  async atualizar(usuarioId: string, veiculoId: string, dados: { apelido?: string; placa?: string; eh_padrao?: boolean }) {
    const { apelido, placa, eh_padrao } = dados;

    const existe = await this.pool.query(
      'SELECT id FROM user_vehicles WHERE id = $1 AND user_id = $2',
      [veiculoId, usuarioId],
    );
    if (existe.rowCount ?? 0 === 0) {
      throw naoEncontrado('Veículo não encontrado');
    }

    if (eh_padrao === true) {
      await this.pool.query(
        'UPDATE user_vehicles SET eh_padrao = FALSE WHERE user_id = $1',
        [usuarioId],
      );
    }

    const campos: string[] = [];
    const valores: unknown[] = [];
    let contador = 1;

    if (apelido !== undefined) {
      campos.push(`apelido = $${contador++}`);
      valores.push(apelido);
    }
    if (placa !== undefined) {
      campos.push(`placa = $${contador++}`);
      valores.push(placa);
    }
    if (eh_padrao !== undefined) {
      campos.push(`eh_padrao = $${contador++}`);
      valores.push(eh_padrao);
    }

    if (campos.length === 0) {
      throw dadoInvalido('Nenhum campo para atualizar');
    }

    valores.push(veiculoId, usuarioId);
    campos.push(`atualizado_em = NOW()`);

    const resultado = await this.pool.query(
      `UPDATE user_vehicles
       SET ${campos.join(', ')}
       WHERE id = $${contador++} AND user_id = $${contador++}
       RETURNING id, apelido, placa, eh_padrao, atualizado_em`,
      valores,
    );

    return resultado.rows[0];
  }

  async excluir(usuarioId: string, veiculoId: string) {
    const resultado = await this.pool.query(
      'DELETE FROM user_vehicles WHERE id = $1 AND user_id = $2 RETURNING id',
      [veiculoId, usuarioId],
    );

    if (resultado.rowCount ?? 0 === 0) {
      throw naoEncontrado('Veículo não encontrado');
    }

    return { mensagem: 'Veículo excluído com sucesso' };
  }
}
