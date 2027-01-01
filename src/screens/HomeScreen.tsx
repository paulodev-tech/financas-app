import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { CategorySummary } from '../components/CategorySummary';
import { ExpenseLimit } from '../components/ExpenseLimit';
import { MonthComparison } from '../components/MonthComparison';
import { SummaryCard } from '../components/SummaryCard';
import { TransactionItem } from '../components/TransactionItem';
import { useTransactions } from '../hooks/useTransactions';
import type { TransactionType } from '../types/transaction';
import { parseAmountInput } from '../utils/amount';
import { summarizeByCategory } from '../utils/categorySummary';
import { filterTransactions, type TransactionFilter } from '../utils/filterTransactions';
import { compareMonths } from '../utils/monthComparison';
import { sortTransactions, type TransactionSort } from '../utils/sortTransactions';

const FILTERS: { value: TransactionFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'income', label: 'Receitas' },
  { value: 'expense', label: 'Despesas' },
];

const SORTS: { value: TransactionSort; label: string }[] = [
  { value: 'recent', label: 'Mais recentes' },
  { value: 'oldest', label: 'Mais antigas' },
  { value: 'highest', label: 'Maior valor' },
  { value: 'lowest', label: 'Menor valor' },
];

export function HomeScreen() {
  const { transactions, add, remove, summary } = useTransactions();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Geral');
  const [type, setType] = useState<TransactionType>('expense');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<TransactionFilter>('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<TransactionSort>('recent');

  const visible = useMemo(
    () => sortTransactions(filterTransactions(transactions, filter, search), sort),
    [transactions, filter, search, sort],
  );
  const isFiltering = filter !== 'all' || search.trim() !== '';
  // O resumo acompanha o que está visível: busca e filtro mudam os totais.
  const categorySummary = useMemo(() => summarizeByCategory(visible), [visible]);
  // O comparativo mensal usa todas as transações: busca e filtro não o alteram.
  const monthComparison = useMemo(() => compareMonths(transactions), [transactions]);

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
      <TextInput
        style={styles.input}
        placeholder="Buscar por descrição ou categoria"
        accessibilityLabel="Buscar transações"
        value={search}
        onChangeText={setSearch}
        returnKeyType="search"
      />
      <View style={styles.row}>
        {FILTERS.map((option) => (
          <Pressable
            key={option.value}
            style={[styles.chip, filter === option.value && styles.chipActive]}
            onPress={() => setFilter(option.value)}
            accessibilityRole="button"
            accessibilityLabel={`Mostrar ${option.label.toLowerCase()}`}
            accessibilityState={{ selected: filter === option.value }}
          >
            <Text>{option.label}</Text>
          </Pressable>
        ))}
        {isFiltering ? (
          <Text style={styles.count} accessibilityLiveRegion="polite">
            {visible.length} de {transactions.length}
          </Text>
        ) : null}
      </View>
      <View style={[styles.row, styles.sortRow]}>
        {SORTS.map((option) => (
          <Pressable
            key={option.value}
            style={[styles.chip, sort === option.value && styles.chipActive]}
            onPress={() => setSort(option.value)}
            accessibilityRole="button"
            accessibilityLabel={`Ordenar por ${option.label.toLowerCase()}`}
            accessibilityState={{ selected: sort === option.value }}
          >
            <Text>{option.label}</Text>
          </Pressable>
        ))}
      </View>
      <FlatList
        data={visible}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ gap: 10, paddingBottom: 24 }}
        ListHeaderComponent={
          <View style={{ gap: 10 }}>
            <ExpenseLimit transactions={transactions} />
            <MonthComparison data={monthComparison} />
            <CategorySummary items={categorySummary} />
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>
            {transactions.length === 0
              ? 'Nenhuma transação ainda. Adicione a primeira acima.'
              : 'Nenhuma transação encontrada para esse filtro.'}
          </Text>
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
  sortRow: { flexWrap: 'wrap' },
  chip: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, backgroundColor: '#e7ece7' },
  chipActive: { backgroundColor: '#b7d8c4' },
  button: { flex: 1, backgroundColor: '#137333', borderRadius: 12, padding: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' },
  error: { color: '#b3261e' },
  count: { color: '#666', marginLeft: 'auto' },
  empty: { color: '#666', textAlign: 'center', marginTop: 24 },
});
