import { Pool } from 'pg';
import { dadoInvalido, naoEncontrado } from '../../lib/httpError';

export class FuelController {
  constructor(private pool: Pool) {}

  async listarPrecos(usuarioId?: string) {
    if (usuarioId) {
      const resultado = await this.pool.query(
        `SELECT id, tipo_combustivel, preco_por_litro, nome_posto, registrado_em
         FROM fuel_prices
         WHERE user_id = $1 OR user_id IS NULL
         ORDER BY tipo_combustivel, registrado_em DESC`,
        [usuarioId],
      );
      return resultado.rows;
    }

    const resultado = await this.pool.query(
      `SELECT id, tipo_combustivel, preco_por_litro, nome_posto, registrado_em
       FROM fuel_prices
       WHERE user_id IS NULL
       ORDER BY tipo_combustivel, registrado_em DESC`,
    );
    return resultado.rows;
  }

  async cadastrarPreco(usuarioId: string, dados: { tipo_combustivel: string; preco_por_litro: number; nome_posto?: string }) {
    const { tipo_combustivel, preco_por_litro, nome_posto } = dados;

    const resultado = await this.pool.query(
      `INSERT INTO fuel_prices (user_id, tipo_combustivel, preco_por_litro, nome_posto)
       VALUES ($1, $2, $3, $4)
       RETURNING id, tipo_combustivel, preco_por_litro, nome_posto, registrado_em`,
      [usuarioId, tipo_combustivel, preco_por_litro, nome_posto],
    );

    return resultado.rows[0];
  }

  async compararCombustiveis(usuarioId: string, dados: { veiculo_id: string; tipo_combustivel: string; distancia_km: number }) {
    const { veiculo_id, tipo_combustivel, distancia_km } = dados;

    const veiculo = await this.pool.query(
      `SELECT uv.id, uv.vehicle_model_id, vm.marca, vm.modelo, vm.versao, vm.ano,
              vc.tipo_combustivel as combustivel_veiculo, vc.consumo_cidade, vc.consumo_rodovia,
              vc.consumo_cidade_ajustado, vc.consumo_rodovia_ajustado
       FROM user_vehicles uv
       JOIN vehicle_models vm ON uv.vehicle_model_id = vm.id
       LEFT JOIN vehicle_consumption vc ON vc.vehicle_model_id = vm.id
       WHERE uv.id = $1 AND uv.user_id = $2`,
      [veiculo_id, usuarioId],
    );

    if (veiculo.rowCount ?? 0 === 0) {
      throw naoEncontrado('Veículo não encontrado');
    }

    const v = veiculo.rows[0];

    const consumoSelecionado = v.consumo_rodovia_ajustado ?? v.consumo_rodovia ?? v.consumo_cidade_ajustado ?? v.consumo_cidade;
    if (!consumoSelecionado) {
      throw dadoInvalido('Consumo não disponível para este veículo');
    }

    const precoResultado = await this.pool.query(
      `SELECT tipo_combustivel, preco_por_litro
       FROM fuel_prices
       WHERE (user_id = $1 OR user_id IS NULL)
       ORDER BY 
         CASE WHEN user_id = $1 THEN 0 ELSE 1 END,
         registrado_em DESC
       LIMIT 1`,
      [usuarioId],
    );

    if (precoResultado.rowCount ?? 0 === 0) {
      throw dadoInvalido('Preço do combustível não cadastrado');
    }

    const precoPorLitro = precoResultado.rows[0].preco_por_litro;
    const litrosNecessarios = distancia_km / Number(consumoSelecionado);
    const custoEstimado = litrosNecessarios * precoPorLitro;

    return {
      veiculo: {
        id: v.id,
        modelo: `${v.marca} ${v.modelo} ${v.versao || ''}`.trim(),
        ano: v.ano,
        consumo_km_por_litro: Number(consumoSelecionado),
      },
      combustível: tipo_combustivel,
      preco_por_litro: precoPorLitro,
      distancia_km,
      litros_necessarios: Number(litrosNecessarios.toFixed(2)),
      custo_estimado: Number(custoEstimado.toFixed(2)),
    };
  }

  async precoEquilibrioEtanol(usuarioId: string, veiculo_id: string) {
    const veiculo = await this.pool.query(
      `SELECT vc.consumo_cidade as consumo_gasolina, vc.consumo_etanol
       FROM user_vehicles uv
       JOIN vehicle_models vm ON uv.vehicle_model_id = vm.id
       LEFT JOIN vehicle_consumption vc ON vc.vehicle_model_id = vm.id
       WHERE uv.id = $1 AND uv.user_id = $2`,
      [veiculo_id, usuarioId],
    );

    if (veiculo.rowCount ?? 0 === 0) {
      throw naoEncontrado('Veículo não encontrado');
    }

    const v = veiculo.rows[0];
    const consumoGasolina = Number(v.consumo_gasolina);
    const consumoEtanol = Number(v.consumo_etanol);

    if (!consumoGasolina || !consumoEtanol) {
      throw dadoInvalido('Consumo de gasolina e etanol não disponível para este veículo');
    }

    const precoGasolinaResultado = await this.pool.query(
      `SELECT preco_por_litro FROM fuel_prices
       WHERE tipo_combustivel = 'G' AND (user_id = $1 OR user_id IS NULL)
       ORDER BY CASE WHEN user_id = $1 THEN 0 ELSE 1 END, registrado_em DESC
       LIMIT 1`,
      [usuarioId],
    );

    if (precoGasolinaResultado.rowCount ?? 0 === 0) {
      throw dadoInvalido('Preço da gasolina não cadastrado');
    }

    const precoGasolina = Number(precoGasolinaResultado.rows[0].preco_por_litro);
    const precoEquilibrio = (precoGasolina * consumoEtanol) / consumoGasolina;

    return {
      veiculo_id,
      preco_gasolina: precoGasolina,
      consumo_gasolina: consumoGasolina,
      consumo_etanol: consumoEtanol,
      preco_equilibrio_etanol: Number(precoEquilibrio.toFixed(2)),
      regra_70_porcento: Number((precoGasolina * 0.7).toFixed(2)),
    };
  }
}
