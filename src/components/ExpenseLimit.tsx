import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { loadExpenseLimit, saveExpenseLimit } from '../services/storage';
import type { Transaction } from '../types/transaction';
import { parseAmountInput } from '../utils/amount';
import { evaluateExpenseLimit, type ExpenseLimitStatus } from '../utils/expenseLimit';

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const fmtPercent = (v: number) => `${v.toFixed(1).replace('.', ',')}%`;

const STATUS_COLORS: Record<ExpenseLimitStatus, string> = {
  within: '#137333',
  warning: '#b26a00',
  exceeded: '#b3261e',
};

/**
 * Limite mensal de despesas: o usuário define o teto do mês (salvo no
 * aparelho) e acompanha quanto já gastou em uma barra de progresso,
 * com alerta visual ao se aproximar do limite e ao estourá-lo.
 */
export function ExpenseLimit({ transactions }: { transactions: Transaction[] }) {
  const [limit, setLimit] = useState<number | null>(null);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadExpenseLimit()
      .then(setLimit)
      .catch(() => setLimit(null));
  }, []);

  const progress = useMemo(
    () => (limit === null ? null : evaluateExpenseLimit(transactions, limit)),
    [transactions, limit],
  );

  function submit() {
    const value = parseAmountInput(input);
    if (value === null) {
      setError('Informe um limite válido maior que zero (ex.: 1.500,00).');
      return;
    }
    setLimit(value);
    saveExpenseLimit(value).catch(() => undefined);
    setInput('');
    setError('');
  }

  function clear() {
    setLimit(null);
    saveExpenseLimit(null).catch(() => undefined);
    setInput('');
    setError('');
  }

  const statusMessage = !progress
    ? ''
    : progress.status === 'exceeded'
      ? `Limite estourado em ${fmt(Math.abs(progress.remaining))} neste mês.`
      : progress.remaining === 0
        ? 'Você atingiu o limite de despesas deste mês.'
        : progress.status === 'warning'
          ? `Atenção: você já usou ${fmtPercent(progress.percentUsed)} do limite; restam ${fmt(progress.remaining)}.`
          : `Ainda restam ${fmt(progress.remaining)} do limite deste mês.`;

  return (
    <View style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">
        Limite mensal de despesas
      </Text>
      {progress ? (
        <View style={styles.progress}>
          <Text style={styles.amounts}>
            {fmt(progress.spent)} de {fmt(progress.limit)} · {fmtPercent(progress.percentUsed)}
          </Text>
          <View
            style={styles.track}
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel={`Despesas do mês: ${fmt(progress.spent)} de um limite de ${fmt(progress.limit)}, ${fmtPercent(progress.percentUsed)} usado`}
            accessibilityValue={{ min: 0, max: 100, now: Math.min(progress.percentUsed, 100) }}
          >
            <View
              style={[
                styles.bar,
                {
                  width: `${Math.min(progress.percentUsed, 100)}%`,
                  backgroundColor: STATUS_COLORS[progress.status],
                },
              ]}
            />
          </View>
          <Text
            style={[styles.status, { color: STATUS_COLORS[progress.status] }]}
            accessibilityLiveRegion="polite"
          >
            {statusMessage}
          </Text>
        </View>
      ) : (
        <Text style={styles.hint}>
          Defina um limite para acompanhar quanto das despesas do mês já foi usado.
        </Text>
      )}
      <View style={styles.row}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder={limit === null ? 'Limite do mês (ex.: 1.500,00)' : 'Novo limite do mês'}
          accessibilityLabel="Limite mensal de despesas"
          keyboardType="decimal-pad"
          value={input}
          onChangeText={(text) => {
            setInput(text);
            setError('');
          }}
        />
        <Pressable
          style={styles.button}
          onPress={submit}
          accessibilityRole="button"
          accessibilityLabel={limit === null ? 'Definir limite mensal' : 'Atualizar limite mensal'}
        >
          <Text style={styles.buttonText}>{limit === null ? 'Definir' : 'Atualizar'}</Text>
        </Pressable>
        {limit !== null ? (
          <Pressable
            style={styles.clearButton}
            onPress={clear}
            accessibilityRole="button"
            accessibilityLabel="Remover limite mensal"
          >
            <Text style={styles.clearText}>Remover</Text>
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, gap: 10 },
  title: { fontWeight: '700', fontSize: 16 },
  hint: { color: '#666' },
  progress: { gap: 6 },
  amounts: { fontWeight: '600' },
  track: { height: 8, borderRadius: 999, backgroundColor: '#e7ece7', overflow: 'hidden' },
  bar: { height: '100%', borderRadius: 999 },
  status: { fontWeight: '600' },
  row: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#dde3dd' },
  button: { backgroundColor: '#137333', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 16 },
  buttonText: { color: '#fff', fontWeight: '700' },
  clearButton: { paddingVertical: 12, paddingHorizontal: 4 },
  clearText: { color: '#b3261e', fontWeight: '600' },
  error: { color: '#b3261e' },
});
