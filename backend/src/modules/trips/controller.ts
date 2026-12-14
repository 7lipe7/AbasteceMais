import { Pool } from 'pg';
import { dadoInvalido, naoEncontrado } from '../../lib/httpError';

export class TripsController {
  constructor(private pool: Pool) {}

  async listar(usuarioId: string) {
    const resultado = await this.pool.query(
      `SELECT t.id, t.origem, t.destino, t.distancia_km, t.tipo_combustivel,
              t.preco_por_litro, t.consumo_km_por_litro, t.litros_necessarios,
              t.custo_estimado, t.tipo_rota, t.criado_em,
              uv.apelido as veiculo_apelido, vm.marca, vm.modelo
       FROM trips t
       JOIN user_vehicles uv ON t.vehicle_id = uv.id
       JOIN vehicle_models vm ON uv.vehicle_model_id = vm.id
       WHERE t.user_id = $1
       ORDER BY t.criado_em DESC`,
      [usuarioId],
    );
    return resultado.rows;
  }

  async criar(usuarioId: string, dados: {
    veiculo_id: string;
    origem: string;
    destino: string;
    distancia_km: number;
    tipo_combustivel: string;
  }) {
    const { veiculo_id, origem, destino, distancia_km, tipo_combustivel } = dados;

    const veiculo = await this.pool.query(
      `SELECT uv.id, uv.user_id, vm.consumo_rodovia_ajustado, vm.consumo_cidade_ajustado
       FROM user_vehicles uv
       JOIN vehicle_models vm ON uv.vehicle_model_id = vm.id
       WHERE uv.id = $1 AND uv.user_id = $2`,
      [veiculo_id, usuarioId],
    );

    if (veiculo.rowCount ?? 0 === 0) {
      throw naoEncontrado('Veículo não encontrado');
    }

    const consumo = Number(
      veiculo.rows[0].consumo_rodovia_ajustado ||
      veiculo.rows[0].consumo_cidade_ajustado ||
      0
    );

    if (!consumo || consumo <= 0) {
      throw dadoInvalido('Consumo do veículo não disponível');
    }

    const precoResultado = await this.pool.query(
      `SELECT preco_por_litro FROM fuel_prices
       WHERE tipo_combustivel = $1 AND (user_id = $2 OR user_id IS NULL)
       ORDER BY CASE WHEN user_id = $2 THEN 0 ELSE 1 END, registrado_em DESC
       LIMIT 1`,
      [tipo_combustivel, usuarioId],
    );

    if (precoResultado.rowCount ?? 0 === 0) {
      throw dadoInvalido('Preço do combustível não cadastrado');
    }

    const precoPorLitro = Number(precoResultado.rows[0].preco_por_litro);
    const litrosNecessarios = distancia_km / consumo;
    const custoEstimado = litrosNecessarios * precoPorLitro;

    const resultado = await this.pool.query(
      `INSERT INTO trips (user_id, vehicle_id, origem, destino, distancia_km,
               tipo_combustivel, preco_por_litro, consumo_km_por_litro,
               litros_necessarios, custo_estimado, tipo_rota)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING id, origem, destino, distancia_km, tipo_combustivel,
               preco_por_litro, consumo_km_por_litro, litros_necessarios,
               custo_estimado, tipo_rota, criado_em`,
      [usuarioId, veiculo_id, origem, destino, distancia_km,
       tipo_combustivel, precoPorLitro, consumo,
       Number(litrosNecessarios.toFixed(2)),
       Number(custoEstimado.toFixed(2)),
       'rodovia'],
    );

    return resultado.rows[0];
  }

  async obterPorId(usuarioId: string, viagemId: string) {
    const resultado = await this.pool.query(
      `SELECT t.id, t.origem, t.destino, t.distancia_km, t.tipo_combustivel,
              t.preco_por_litro, t.consumo_km_por_litro, t.litros_necessarios,
              t.custo_estimado, t.tipo_rota, t.criado_em,
              uv.apelido as veiculo_apelido, vm.marca, vm.modelo
       FROM trips t
       JOIN user_vehicles uv ON t.vehicle_id = uv.id
       JOIN vehicle_models vm ON uv.vehicle_model_id = vm.id
       WHERE t.id = $1 AND t.user_id = $2`,
      [viagemId, usuarioId],
    );

    if (resultado.rowCount ?? 0 === 0) {
      throw naoEncontrado('Viagem não encontrada');
    }

    return resultado.rows[0];
  }

  async excluir(usuarioId: string, viagemId: string) {
    const resultado = await this.pool.query(
      'DELETE FROM trips WHERE id = $1 AND user_id = $2 RETURNING id',
      [viagemId, usuarioId],
    );

    if (resultado.rowCount ?? 0 === 0) {
      throw naoEncontrado('Viagem não encontrada');
    }

    return { mensagem: 'Viagem excluída com sucesso' };
  }
}
