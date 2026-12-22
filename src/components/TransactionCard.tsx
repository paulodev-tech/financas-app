import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Transaction } from "../types/transaction";

interface Props { transaction: Transaction; onRemove: (id: string) => void; }

export function formatCurrency(value: number): string { return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); }

export function TransactionCard({ transaction, onRemove }: Props) {
  const isIncome = transaction.type === "income";
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.title}>{transaction.title}</Text>
        
        <Text style={styles.category}>{transaction.category}
        </Text>
        
        <Text style={[styles.amount, isIncome ? styles.income : styles.expense]}>{isIncome ? "+ " : "- "}{formatCurrency(transaction.amount)}
        </Text>
        <TouchableOpacity onPress={() => onRemove(transaction.id)}><Text style={styles.remove}>Remover
        </Text>
        </TouchableOpacity>
      </View>
    </View>
      );
        }


        const styles = StyleSheet.create({
          card: { backgroundColor: "#fff", borderRadius: 12, padding: 16, marginBottom: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
          info: { flex: 1 }, title: { fontSize: 16, fontWeight: "600", color: "#1f2937" },
          category: { fontSize: 13, color: "#6b7280", marginTop: 2 }, amount: { fontSize: 16, fontWeight: "700" },
          income: { color: "#16a34a" }, expense: { color: "#dc2626" }, remove: { color: "#dc2626", fontSize: 13, marginLeft: 12 },
        });
