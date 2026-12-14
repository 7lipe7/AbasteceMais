type RegrasCampo = {
  obrigatorio?: boolean;
  tipo?: 'string' | 'number' | 'boolean' | 'email';
  minimo?: number;
  maximo?: number;
};

export const schemaAtualizarModelo: Record<string, RegrasCampo> = {
  marca: { obrigatorio: false, tipo: 'string' },
  modelo: { obrigatorio: false, tipo: 'string' },
  versao: { obrigatorio: false, tipo: 'string' },
  motor: { obrigatorio: false, tipo: 'string' },
  ano: { obrigatorio: false, tipo: 'number' },
  tipo_combustivel: { obrigatorio: false, tipo: 'string' },
  categoria: { obrigatorio: false, tipo: 'string' },
  classificacao_pbe: { obrigatorio: false, tipo: 'string' },
};

export const schemaCadastrarPreco: Record<string, RegrasCampo> = {
  tipo_combustivel: { obrigatorio: true, tipo: 'string' },
  preco_por_litro: { obrigatorio: true, tipo: 'number', minimo: 0 },
  nome_posto: { obrigatorio: false, tipo: 'string', maximo: 200 },
  source: { obrigatorio: false, tipo: 'string', maximo: 50 },
};

export const schemaCriarUsuario: Record<string, RegrasCampo> = {
  nome: { obrigatorio: true, tipo: 'string', minimo: 3, maximo: 100 },
  email: { obrigatorio: true, tipo: 'email' },
  senha: { obrigatorio: true, tipo: 'string', minimo: 6 },
  papel: { obrigatorio: false, tipo: 'string' },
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

    if (regras.tipo === 'email' && typeof valor === 'string') {
      const emailRegex = /^\S+@\S+\.\S+$/;
      if (!emailRegex.test(valor)) {
        erros.push(`O campo "${campo}" deve ser um e-mail válido`);
      }
    }
  }

  return erros;
}
