import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Transaction } from '../types/transaction';

const KEY = '@financas:transactions';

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
