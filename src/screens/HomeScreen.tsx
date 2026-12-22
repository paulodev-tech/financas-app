import React, { useState } from "react";
import { ActivityIndicator, Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { formatCurrency, TransactionCard } from "../components/TransactionCard";
import { useTransactions } from "../hooks/useTransactions";
import { TransactionType } from "../types/transaction";

export function HomeScreen() {
  const { transactions, loading, summary, addTransaction, removeTransaction } = useTransactions();
  const [title, setTitle] = useState(""); const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(""); const [type, setType] = useState<TransactionType>("expense");

  function handleAdd() {
    const value = Number(amount.replace(",", "."));
    if (!title.trim() || !category.trim() || !(value > 0)) { Alert.alert("Atenção", "Preencha título, categoria e um valor válido."); return; }
    addTransaction({ title: title.trim(), amount: value, category: category.trim(), type });
    setTitle(""); setAmount(""); setCategory("");
  }

  if (loading) { return <ActivityIndicator style={styles.loading} size="large" />; }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Minhas finanças</Text>
        <Text style={styles.balance}>Saldo: {formatCurrency(summary.balance)}</Text>
          <TextInput style={styles.input} placeholder="Título" value={title} onChangeText={setTitle} />
          <TextInput style={styles.input} placeholder="Valor (ex.: 49,90)" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" />
          <TextInput style={styles.input} placeholder="Categoria" value={category} onChangeText={setCategory} />
          <Button title={type === "expense" ? "Tipo: despesa" : "Tipo: receita"} onPress={() => setType(type === "expense" ? "income" : "expense")} />
          <Button title="Adicionar transação" onPress={handleAdd} />
          <FlatList data={transactions} keyExtractor={(item) => item.id} style={styles.list} renderItem={({ item }) => <TransactionCard transaction={item} onRemove={removeTransaction} />} ListEmptyComponent={<Text style={styles.empty}>Nenhuma transação cadastrada.</Text>} />
    </View>
    );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6", padding: 20, paddingTop: 56 },
  heading: { fontSize: 28, fontWeight: "700", color: "#111827" }, balance: { fontSize: 18, marginVertical: 12, color: "#1f2937" },
  input: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#d1d5db", borderRadius: 8, padding: 12, marginBottom: 10 },
  list: { marginTop: 16 }, empty: { textAlign: "center", color: "#6b7280", marginTop: 24 }, loading: { flex: 1 },
});
