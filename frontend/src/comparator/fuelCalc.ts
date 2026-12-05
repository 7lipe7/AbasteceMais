
//  Tipos


export interface EntradaDeComparacao {
  gasolinaPrecoLitro: number; // preço da gasolina (R$/l)
  etanolPrecoLitro: number; // preço do etanol (R$/l)
  gasolinaKmPorLitro: number; // consumo com gasolina (km/l)
  etanolKmPorLitro: number; // consumo com etanol (km/l)
}

export interface CustoCombustivel {
  custoPorKm: number; // custo por km (R$/km)
  custoPor100Km: number; // custo a cada 100 km (R$/100km)
}

export interface ResultadoComparacao {
  gasolina: CustoCombustivel;
  etanol: CustoCombustivel;
  melhorCombustivel: 'gasolina' | 'etanol';
  percentualEconomia: number;
  precoEquilibrioEtanol: number;
  regraPraticaEtanol: number;
}


//  Funções puras de cálculo


/** Custo por quilômetro = preço/litro ÷ consumo (km/l). */
export function custoPorKm(precoPorLitro: number, kmPorLitro: number): number {
  return precoPorLitro / kmPorLitro;
}

/** Custo a cada 100 km rodados. */
export function custoPor100Km(precoPorLitro: number, kmPorLitro: number): number {
  return custoPorKm(precoPorLitro, kmPorLitro) * 100;
}

/**
 * Preço de equilíbrio do etanol (P_eq): o preço MÁXIMO do etanol que ainda
 * compensa versus a gasolina, considerando os consumos REAIS do veículo.
 *
 *   P_eq = (P_gasolina × K_etanol) / K_gasolina
 */
export function precoEquilibrioEtanol(
  gasolinaPreco: number,
  etanolConsumo: number,
  gasolinaConsumo: number,
): number {
  return (gasolinaPreco * etanolConsumo) / gasolinaConsumo;
}

/** Regra prática dos 70% (estimativa genérica — NÃO usa o consumo real). */
export function precoPraticoEtanol(precoGasolina: number): number {
  return precoGasolina * 0.7;
}

/** Diferença percentual do mais caro sobre o mais barato (sempre >= 0). */
function percentualMaisCaro(maisBarato: number, maisCaro: number): number {
  return ((maisCaro - maisBarato) / maisBarato) * 100;
}

/**
 * Compara etanol e gasolina e devolve todos os números + a decisão.
 * Regra central: MENOR custo por km = mais econômico.
 */
export function compararCombustiveis(input: EntradaDeComparacao): ResultadoComparacao {
  const {
    gasolinaPrecoLitro,
    etanolPrecoLitro,
    gasolinaKmPorLitro,
    etanolKmPorLitro,
  } = input;

  const gasolina: CustoCombustivel = {
    custoPorKm: custoPorKm(gasolinaPrecoLitro, gasolinaKmPorLitro),
    custoPor100Km: custoPor100Km(gasolinaPrecoLitro, gasolinaKmPorLitro),
  };

  const etanol: CustoCombustivel = {
    custoPorKm: custoPorKm(etanolPrecoLitro, etanolKmPorLitro),
    custoPor100Km: custoPor100Km(etanolPrecoLitro, etanolKmPorLitro),
  };

  const etanolMelhor = etanol.custoPorKm < gasolina.custoPorKm;
  const melhorCombustivel = etanolMelhor ? 'etanol' : 'gasolina';

  const maisBarato = etanolMelhor ? etanol.custoPorKm : gasolina.custoPorKm;
  const maisCaro = etanolMelhor ? gasolina.custoPorKm : etanol.custoPorKm;

  return {
    gasolina,
    etanol,
    melhorCombustivel,
    percentualEconomia: percentualMaisCaro(maisBarato, maisCaro),
    precoEquilibrioEtanol: precoEquilibrioEtanol(
      gasolinaPrecoLitro,
      etanolKmPorLitro,
      gasolinaKmPorLitro,
    ),
    regraPraticaEtanol: precoPraticoEtanol(gasolinaPrecoLitro),
  };
}
