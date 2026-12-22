export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string; title: string; amount: number;
  type: TransactionType; category: string; date: string;
}

export interface TransactionSummary { income: number; expense: number; balance: number; }
