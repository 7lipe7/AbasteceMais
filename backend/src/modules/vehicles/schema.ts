type RegrasCampo = {
  obrigatorio?: boolean;
  tipo?: 'string' | 'number' | 'boolean';
  minimo?: number;
  maximo?: number;
};

export const schemaCadastroVeiculo: Record<string, RegrasCampo> = {
  vehicle_model_id: { obrigatorio: true, tipo: 'string' },
  apelido: { obrigatorio: false, tipo: 'string', maximo: 100 },
  placa: { obrigatorio: false, tipo: 'string', maximo: 20 },
  eh_padrao: { obrigatorio: false, tipo: 'boolean' },
};

export const schemaAtualizacaoVeiculo: Record<string, RegrasCampo> = {
  apelido: { obrigatorio: false, tipo: 'string', maximo: 100 },
  placa: { obrigatorio: false, tipo: 'string', maximo: 20 },
  eh_padrao: { obrigatorio: false, tipo: 'boolean' },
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
