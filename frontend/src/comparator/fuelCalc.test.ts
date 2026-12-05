import { describe, it, expect } from 'vitest';
import {
  custoPorKm,
  custoPor100Km,
  precoEquilibrioEtanol,
  precoPraticoEtanol,
  compararCombustiveis,
} from './fuelCalc';

describe('custoPorKm', () => {
  it('exporta as funções de cálculo', () => {
    expect(custoPorKm).toBeTypeOf('function');
    expect(custoPor100Km).toBeTypeOf('function');
    expect(precoEquilibrioEtanol).toBeTypeOf('function');
    expect(precoPraticoEtanol).toBeTypeOf('function');
    expect(compararCombustiveis).toBeTypeOf('function');
  });

  it('divide o preço por litro pelo consumo (km/l)', () => {
    // R$ 5,00 / 12 km/l = 0,4167 R$/km
    expect(custoPorKm(5, 12)).toBeCloseTo(0.4167, 4);
  });
});

describe('custoPor100Km', () => {
  it('é o custo por km multiplicado por 100', () => {
    // 5 / 12 = 0,4167 R$/km -> 41,667 R$/100km
    expect(custoPor100Km(5, 12)).toBeCloseTo(41.6667, 4);
  });
});

describe('precoEquilibrioEtanol', () => {
  it('aplica P_eq = (P_gasolina x K_etanol) / K_gasolina', () => {
    // (5,00 x 8,5) / 12 = 3,5417
    expect(precoEquilibrioEtanol(5, 8.5, 12)).toBeCloseTo(3.5417, 4);
  });

  it('iguala ao preço da gasolina quando os consumos são iguais', () => {
    expect(precoEquilibrioEtanol(6, 11, 11)).toBeCloseTo(6, 8);
  });
});

describe('precoPraticoEtanol', () => {
  it('retorna 70% do preço da gasolina', () => {
    expect(precoPraticoEtanol(5)).toBeCloseTo(3.5, 8);
  });
});

describe('compararCombustiveis', () => {
  it('escolhe o etanol quando ele é mais econômico por km', () => {
    // Gasolina: 5,00 / 12 = 0,4167 | Etanol: 3,00 / 8,5 = 0,3529 -> etanol vence
    const resultado = compararCombustiveis({
      gasolinaPrecoLitro: 5,
      etanolPrecoLitro: 3,
      gasolinaKmPorLitro: 12,
      etanolKmPorLitro: 8.5,
    });

    expect(resultado.melhorCombustivel).toBe('etanol');
    expect(resultado.etanol.custoPorKm).toBeLessThan(resultado.gasolina.custoPorKm);
  });

  it('escolhe a gasolina quando o etanol não compensa', () => {
    // Gasolina: 5,00 / 12 = 0,4167 | Etanol: 4,00 / 8 = 0,5 -> gasolina vence
    const resultado = compararCombustiveis({
      gasolinaPrecoLitro: 5,
      etanolPrecoLitro: 4,
      gasolinaKmPorLitro: 12,
      etanolKmPorLitro: 8,
    });

    expect(resultado.melhorCombustivel).toBe('gasolina');
    expect(resultado.gasolina.custoPorKm).toBeLessThan(resultado.etanol.custoPorKm);
  });

  it('calcula a economia percentual do mais barato sobre o mais caro', () => {
    // (0,5 - 0,4167) / 0,4167 x 100 = 20%
    const resultado = compararCombustiveis({
      gasolinaPrecoLitro: 5,
      etanolPrecoLitro: 4,
      gasolinaKmPorLitro: 12,
      etanolKmPorLitro: 8,
    });

    expect(resultado.percentualEconomia).toBeCloseTo(20, 4);
  });

  it('devolve o preço de equilíbrio e a regra dos 70% baseados na gasolina', () => {
    const resultado = compararCombustiveis({
      gasolinaPrecoLitro: 5,
      etanolPrecoLitro: 3,
      gasolinaKmPorLitro: 12,
      etanolKmPorLitro: 8.5,
    });

    expect(resultado.precoEquilibrioEtanol).toBeCloseTo(3.5417, 4);
    expect(resultado.regraPraticaEtanol).toBeCloseTo(3.5, 8);
  });
});
