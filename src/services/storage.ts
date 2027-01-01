import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Transaction } from '../types/transaction';

const KEY = '@financas:transactions';
const LIMIT_KEY = '@financas:monthly-expense-limit';

function isTransaction(value: unknown): value is Transaction {
  if (!value || typeof value !== 'object') return false;
  const tx = value as Record<string, unknown>;
  return (
    typeof tx.id === 'string' &&
    typeof tx.title === 'string' &&
    typeof tx.amount === 'number' &&
    Number.isFinite(tx.amount) &&
    (tx.type === 'income' || tx.type === 'expense') &&
    typeof tx.category === 'string' &&
    typeof tx.date === 'string' &&
    !Number.isNaN(Date.parse(tx.date))
  );
}

/**
 * Lê as transações salvas tolerando dados corrompidos ou de versões antigas:
 * JSON inválido vira lista vazia e itens fora do formato esperado são
 * descartados, em vez de quebrar a tela inicial.
 */
export async function loadTransactions(): Promise<Transaction[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isTransaction) : [];
  } catch {
    return [];
  }
}

export async function saveTransactions(items: Transaction[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(items));
}

/**
 * Lê o limite mensal de despesas salvo. Valor ausente, corrompido ou
 * não positivo vira null (sem limite), em vez de quebrar a tela.
 */
export async function loadExpenseLimit(): Promise<number | null> {
  try {
    const raw = await AsyncStorage.getItem(LIMIT_KEY);
    if (!raw) return null;
    const value = Number(raw);
    return Number.isFinite(value) && value > 0 ? Math.round(value * 100) / 100 : null;
  } catch {
    return null;
  }
}

/** Salva o limite mensal de despesas; null remove o limite salvo. */
export async function saveExpenseLimit(limit: number | null) {
  if (limit === null) await AsyncStorage.removeItem(LIMIT_KEY);
  else await AsyncStorage.setItem(LIMIT_KEY, String(limit));
}
