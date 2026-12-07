/**
 * Utilitários de validação compartilhados entre módulos.
 */
export function campoObrigatorio(valor: unknown, campo: string): string {
  if (typeof valor !== 'string' || valor.trim() === '') {
    throw new Error(`O campo "${campo}" é obrigatório`);
  }
  return valor.trim();
}

export function numeroPositivo(valor: unknown, campo: string): number {
  const num = Number(valor);
  if (!Number.isFinite(num) || num <= 0) {
    throw new Error(`O campo "${campo}" deve ser um número positivo`);
  }
  return num;
}