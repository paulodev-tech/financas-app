import type { Transaction } from '../types/transaction';

export type TransactionSort = 'recent' | 'oldest' | 'highest' | 'lowest';

function timestamp(tx: Transaction): number {
  const value = Date.parse(tx.date);
  return Number.isNaN(value) ? 0 : value;
}

function compare(a: Transaction, b: Transaction, sort: TransactionSort): number {
  switch (sort) {
    case 'oldest':
      return timestamp(a) - timestamp(b);
    case 'highest':
      return b.amount - a.amount;
    case 'lowest':
      return a.amount - b.amount;
    case 'recent':
    default:
      return timestamp(b) - timestamp(a);
  }
}

/**
 * Ordena as transações pelo critério escolhido: mais recentes primeiro
 * (padrão), mais antigas primeiro, maior valor ou menor valor.
 * Em empate, mantém a ordem original da lista (ordenação estável) e a
 * lista recebida não é alterada.
 */
export function sortTransactions(
  transactions: Transaction[],
  sort: TransactionSort,
): Transaction[] {
  return transactions
    .map((tx, index) => ({ tx, index }))
    .sort((a, b) => compare(a.tx, b.tx, sort) || a.index - b.index)
    .map(({ tx }) => tx);
}
