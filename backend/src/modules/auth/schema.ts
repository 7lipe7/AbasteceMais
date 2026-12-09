type RegrasCampo = {
  obrigatorio?: boolean;
  tipo?: 'string' | 'email' | 'senha';
  minimo?: number;
  maximo?: number;
};

export const schemaCadastro: Record<string, RegrasCampo> = {
  nome: { obrigatorio: true, tipo: 'string', minimo: 3, maximo: 100 },
  email: { obrigatorio: true, tipo: 'email' },
  senha: { obrigatorio: true, tipo: 'senha', minimo: 6 },
};

export const schemaLogin: Record<string, RegrasCampo> = {
  email: { obrigatorio: true, tipo: 'email' },
  senha: { obrigatorio: true, tipo: 'senha' },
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

    if (regras.tipo === 'email' && typeof valor === 'string') {
      const emailRegex = /^\S+@\S+\.\S+$/;
      if (!emailRegex.test(valor)) {
        erros.push(`O campo "${campo}" deve ser um e-mail válido`);
      }
    }

    if (regras.tipo === 'senha' && typeof valor === 'string') {
      if (valor.length < (regras.minimo || 6)) {
        erros.push(`O campo "${campo}" deve ter pelo menos ${regras.minimo || 6} caracteres`);
      }
    }
  }

  return erros;
}
