import { useCallback, useEffect, useMemo, useState } from "react";
import { loadTransactions, saveTransactions } from "../services/storage";
import { Transaction, TransactionSummary } from "../types/transaction";

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]); const [loading, setLoading] = useState(true);
  useEffect(() => { loadTransactions().then((data) => { setTransactions(data); setLoading(false); }); }, []);
  const persist = useCallback(async (next: Transaction[]) => { setTransactions(next); await saveTransactions(next); }, []);
  const addTransaction = useCallback((input: Omit<Transaction, "id" | "date">) => { void persist([{ ...input, id: String(Date.now()), date: new Date().toISOString() }, ...transactions]); }, [persist, transactions]);
  const removeTransaction = useCallback((id: string) => { void persist(transactions.filter((t) => t.id !== id)); }, [persist, transactions]);
  const summary = useMemo<TransactionSummary>(() => { const income = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0); const expense = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0); return { income, expense, balance: income - expense }; }, [transactions]);
  return { transactions, loading, summary, addTransaction, removeTransaction };
}
