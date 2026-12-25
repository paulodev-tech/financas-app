import type { Transaction, TransactionType } from '../types/transaction';

export type TransactionFilter = 'all' | TransactionType;

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Filtra as transações por tipo e por texto livre (descrição ou categoria),
 * sem diferenciar maiúsculas nem acentos: buscar "alimentacao" encontra
 * a categoria "Alimentação". A lista original não é alterada.
 */
export function filterTransactions(
  transactions: Transaction[],
  filter: TransactionFilter,
  query: string,
): Transaction[] {
  const term = normalize(query);
  return transactions.filter((tx) => {
    if (filter !== 'all' && tx.type !== filter) return false;
    if (!term) return true;
    return normalize(tx.title).includes(term) || normalize(tx.category).includes(term);
  });
}
