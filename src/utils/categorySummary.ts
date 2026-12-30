import type { Transaction, TransactionType } from '../types/transaction';

export interface CategorySummary {
  category: string;
  total: number;
  count: number;
  /** Participação no total do tipo escolhido, de 0 a 1. */
  share: number;
}

/**
 * Agrupa as transações de um tipo (despesas, por padrão) por categoria e
 * devolve o total, a quantidade e a participação de cada uma, da maior
 * para a menor. Categorias que só diferem por maiúsculas ou espaços são
 * somadas juntas ("Mercado" e " mercado " viram uma só, mantendo o nome
 * da primeira ocorrência). Sem transações do tipo, devolve lista vazia.
 * A lista recebida não é alterada.
 */
export function summarizeByCategory(
  transactions: Transaction[],
  type: TransactionType = 'expense',
): CategorySummary[] {
  const groups = new Map<string, { category: string; total: number; count: number }>();
  let grandTotal = 0;

  for (const tx of transactions) {
    if (tx.type !== type) continue;
    const name = tx.category.trim() || 'Geral';
    const key = name.toLowerCase();
    const group = groups.get(key) ?? { category: name, total: 0, count: 0 };
    group.total += tx.amount;
    group.count += 1;
    groups.set(key, group);
    grandTotal += tx.amount;
  }

  if (grandTotal <= 0) return [];

  return [...groups.values()]
    .map((group) => ({
      category: group.category,
      total: Math.round(group.total * 100) / 100,
      count: group.count,
      share: group.total / grandTotal,
    }))
    .sort((a, b) => b.total - a.total || a.category.localeCompare(b.category, 'pt-BR'));
}
