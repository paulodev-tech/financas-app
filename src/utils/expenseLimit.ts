import type { Transaction } from '../types/transaction';

export type ExpenseLimitStatus = 'within' | 'warning' | 'exceeded';

export interface ExpenseLimitProgress {
  /** Limite mensal de despesas definido pelo usuário. */
  limit: number;
  /** Total de despesas do mês de referência. */
  spent: number;
  /** Quanto ainda cabe no limite; negativo quando o limite foi estourado. */
  remaining: number;
  /** Percentual do limite já usado (pode passar de 100). */
  percentUsed: number;
  status: ExpenseLimitStatus;
  /** Ano e mês (0 = janeiro) do mês de referência. */
  month: { year: number; month: number };
}

/** A partir deste percentual do limite, o status vira alerta. */
export const EXPENSE_LIMIT_WARNING_PERCENT = 80;

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Avalia as despesas do mês de referência (por padrão, o mês atual)
 * contra um limite mensal: quanto já foi gasto, quanto resta, o
 * percentual usado e o status (dentro do limite, alerta a partir de
 * 80% ou limite estourado). Receitas, transações de outros meses e
 * datas inválidas são ignoradas, e a lista recebida não é alterada.
 * Retorna null quando o limite não é um valor válido maior que zero.
 */
export function evaluateExpenseLimit(
  transactions: Transaction[],
  limit: number,
  reference: Date = new Date(),
): ExpenseLimitProgress | null {
  if (!Number.isFinite(limit) || limit <= 0) return null;

  const month = { year: reference.getFullYear(), month: reference.getMonth() };
  let spent = 0;
  for (const tx of transactions) {
    if (tx.type !== 'expense') continue;
    const date = new Date(tx.date);
    if (Number.isNaN(date.getTime())) continue;
    if (date.getFullYear() === month.year && date.getMonth() === month.month) {
      spent += tx.amount;
    }
  }

  spent = round2(spent);
  const percentUsed = round2((spent / limit) * 100);
  const status: ExpenseLimitStatus =
    spent > limit ? 'exceeded' : percentUsed >= EXPENSE_LIMIT_WARNING_PERCENT ? 'warning' : 'within';

  return {
    limit: round2(limit),
    spent,
    remaining: round2(limit - spent),
    percentUsed,
    status,
    month,
  };
}
