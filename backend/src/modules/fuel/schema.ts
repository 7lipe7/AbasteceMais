type RegrasCampo = {
  obrigatorio?: boolean;
  tipo?: 'string' | 'number' | 'boolean';
  minimo?: number;
  maximo?: number;
};

export const schemaPrecoCombustivel: Record<string, RegrasCampo> = {
  tipo_combustivel: { obrigatorio: true, tipo: 'string' },
  preco_por_litro: { obrigatorio: true, tipo: 'number', minimo: 0 },
  nome_posto: { obrigatorio: false, tipo: 'string', maximo: 200 },
};

export const schemaComparacao: Record<string, RegrasCampo> = {
  veiculo_id: { obrigatorio: true, tipo: 'string' },
  tipo_combustivel: { obrigatorio: true, tipo: 'string' },
  distancia_km: { obrigatorio: true, tipo: 'number', minimo: 0 },
};

export function validar(
  dados: Record<string, unknown>,
  schema: Record<string, RegrasCampo>
): string[] {
  const erros: string[] = [];

  for (const [campo, regras] of Object.entries(schema)) {
    const valor = dados[campo];

    if (regras.obrigatorio && (valor === undefined || valor === null || valor === '')) {
      erros.push(`O campo "${campo}" é obrigatório`);
      continue;
    }

    if (valor === undefined || valor === null) continue;

    if (regras.tipo === 'string' && typeof valor !== 'string') {
      erros.push(`O campo "${campo}" deve ser um texto`);
    }

    if (regras.tipo === 'number' && typeof valor !== 'number') {
      erros.push(`O campo "${campo}" deve ser um número`);
    }

    if (regras.tipo === 'boolean' && typeof valor !== 'boolean') {
      erros.push(`O campo "${campo}" deve ser verdadeiro ou falso`);
    }
  }

  return erros;
}
