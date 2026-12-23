import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SummaryCard } from '../components/SummaryCard';
import { TransactionItem } from '../components/TransactionItem';
import { useTransactions } from '../hooks/useTransactions';
import type { TransactionType } from '../types/transaction';
import { parseAmountInput } from '../utils/amount';

export function HomeScreen() {
  const { transactions, add, remove, summary } = useTransactions();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Geral');
  const [type, setType] = useState<TransactionType>('expense');
  const [error, setError] = useState('');

  function submit() {
    if (!title.trim()) {
      setError('Informe a descrição da transação.');
      return;
    }
    const value = parseAmountInput(amount);
    if (value === null) {
      setError('Informe um valor válido maior que zero (ex.: 350,90).');
      return;
    }
    add(title.trim(), value, type, category.trim() || 'Geral');
    setTitle('');
    setAmount('');
    setError('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading} accessibilityRole="header">
        Minhas finanças
      </Text>
      <SummaryCard {...summary} />
      <TextInput
        style={styles.input}
        placeholder="Descrição (ex.: Mercado)"
        accessibilityLabel="Descrição da transação"
        value={title}
        onChangeText={(text) => {
          setTitle(text);
          setError('');
        }}
      />
      <View style={styles.row}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Valor"
          accessibilityLabel="Valor da transação"
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={(text) => {
            setAmount(text);
            setError('');
          }}
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Categoria"
          accessibilityLabel="Categoria da transação"
          value={category}
          onChangeText={setCategory}
        />
      </View>
      {error ? (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
      <View style={styles.row}>
        <Pressable
          style={[styles.chip, type === 'expense' && styles.chipActive]}
          onPress={() => setType('expense')}
          accessibilityRole="button"
          accessibilityLabel="Marcar como despesa"
          accessibilityState={{ selected: type === 'expense' }}
        >
          <Text>Despesa</Text>
        </Pressable>
        <Pressable
          style={[styles.chip, type === 'income' && styles.chipActive]}
          onPress={() => setType('income')}
          accessibilityRole="button"
          accessibilityLabel="Marcar como receita"
          accessibilityState={{ selected: type === 'income' }}
        >
          <Text>Receita</Text>
        </Pressable>
        <Pressable
          style={styles.button}
          onPress={submit}
          accessibilityRole="button"
          accessibilityLabel="Adicionar transação"
        >
          <Text style={styles.buttonText}>Adicionar</Text>
        </Pressable>
      </View>
      <FlatList
        data={transactions}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ gap: 10, paddingBottom: 24 }}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhuma transação ainda. Adicione a primeira acima.</Text>
        }
        renderItem={({ item }) => <TransactionItem item={item} onRemove={remove} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 14, backgroundColor: '#f4f6f4' },
  heading: { fontSize: 28, fontWeight: '700' },
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#dde3dd' },
  row: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  chip: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, backgroundColor: '#e7ece7' },
  chipActive: { backgroundColor: '#b7d8c4' },
  button: { flex: 1, backgroundColor: '#137333', borderRadius: 12, padding: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' },
  error: { color: '#b3261e' },
  empty: { color: '#666', textAlign: 'center', marginTop: 24 },
});
