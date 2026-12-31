import type { Transaction } from '../types/transaction';

export interface MonthTotals {
  income: number;
  expense: number;
  /** Receitas menos despesas do mês (pode ser negativo). */
  balance: number;
  count: number;
}

export interface MonthComparison {
  /** Ano e mês (0 = janeiro) do mês de referência. */
  currentMonth: { year: number; month: number };
  previousMonth: { year: number; month: number };
  current: MonthTotals;
  previous: MonthTotals;
  /**
   * Variação percentual do mês atual em relação ao anterior.
   * É null quando o mês anterior é zero e o atual não (sem base para
   * comparar, em vez de dividir por zero); zero quando os dois são zero.
   */
  incomeChangePercent: number | null;
  expenseChangePercent: number | null;
  balanceChangePercent: number | null;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function emptyTotals(): MonthTotals {
  return { income: 0, expense: 0, balance: 0, count: 0 };
}

function changePercent(current: number, previous: number): number | null {
  if (previous === 0) return current === 0 ? 0 : null;
  // Math.abs no denominador: com saldo anterior negativo, melhorar o
  // saldo continua sendo variação positiva (e piorar, negativa).
  return round2(((current - previous) / Math.abs(previous)) * 100);
}

/**
 * Compara o mês de referência (por padrão, o mês atual) com o mês
 * anterior: receitas, despesas e saldo dos dois meses e a variação
 * percentual de cada um. Transações fora dos dois meses ou com data
 * inválida são ignoradas, e a lista recebida não é alterada.
 */
export function compareMonths(
  transactions: Transaction[],
  reference: Date = new Date(),
): MonthComparison {
  const currentMonth = { year: reference.getFullYear(), month: reference.getMonth() };
  const previousDate = new Date(currentMonth.year, currentMonth.month - 1, 1);
  const previousMonth = { year: previousDate.getFullYear(), month: previousDate.getMonth() };

  const current = emptyTotals();
  const previous = emptyTotals();

  for (const tx of transactions) {
    const date = new Date(tx.date);
    if (Number.isNaN(date.getTime())) continue;
    const target =
      date.getFullYear() === currentMonth.year && date.getMonth() === currentMonth.month
        ? current
        : date.getFullYear() === previousMonth.year && date.getMonth() === previousMonth.month
          ? previous
          : null;
    if (!target) continue;
    if (tx.type === 'income') target.income += tx.amount;
    else target.expense += tx.amount;
    target.count += 1;
  }

  for (const totals of [current, previous]) {
    totals.income = round2(totals.income);
    totals.expense = round2(totals.expense);
    totals.balance = round2(totals.income - totals.expense);
  }

  return {
    currentMonth,
    previousMonth,
    current,
    previous,
    incomeChangePercent: changePercent(current.income, previous.income),
    expenseChangePercent: changePercent(current.expense, previous.expense),
    balanceChangePercent: changePercent(current.balance, previous.balance),
  };
}
