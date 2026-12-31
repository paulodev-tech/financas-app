import { StyleSheet, Text, View } from 'react-native';
import type { MonthComparison as MonthComparisonData } from '../utils/monthComparison';

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function monthName({ year, month }: { year: number; month: number }): string {
  const name = new Date(year, month, 1).toLocaleDateString('pt-BR', { month: 'long' });
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function fmtChange(percent: number | null): string {
  if (percent === null) return 'sem base no mês anterior';
  if (percent === 0) return 'igual ao mês anterior';
  const sign = percent > 0 ? '+' : '−';
  return `${sign}${Math.abs(percent).toFixed(1).replace('.', ',')}% vs. mês anterior`;
}

/**
 * Comparativo do mês atual com o mês anterior: receitas, despesas e
 * saldo dos dois meses, com a variação percentual de cada um. Sem
 * transações nos dois meses, não renderiza nada.
 */
export function MonthComparison({ data }: { data: MonthComparisonData }) {
  const { current, previous } = data;
  if (current.count === 0 && previous.count === 0) return null;

  const rows = [
    { label: 'Receitas', current: current.income, previous: previous.income, change: data.incomeChangePercent },
    { label: 'Despesas', current: current.expense, previous: previous.expense, change: data.expenseChangePercent },
    { label: 'Saldo', current: current.balance, previous: previous.balance, change: data.balanceChangePercent },
  ];

  return (
    <View style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">
        {monthName(data.currentMonth)} vs. {monthName(data.previousMonth).toLowerCase()}
      </Text>
      {rows.map((row) => (
        <View
          key={row.label}
          style={styles.row}
          accessible
          accessibilityLabel={`${row.label}: ${fmt(row.current)} neste mês, ${fmt(row.previous)} no mês anterior, ${fmtChange(row.change)}`}
        >
          <Text style={styles.label}>{row.label}</Text>
          <View style={styles.values}>
            <Text style={styles.current}>{fmt(row.current)}</Text>
            <Text style={styles.previous}>
              antes {fmt(row.previous)} · {fmtChange(row.change)}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, gap: 10 },
  title: { fontWeight: '700', fontSize: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  label: { fontWeight: '600' },
  values: { alignItems: 'flex-end', gap: 2 },
  current: { fontWeight: '700' },
  previous: { color: '#666', fontSize: 12 },
});
