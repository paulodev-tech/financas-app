import { StyleSheet, Text, View } from 'react-native';
import type { CategorySummary as CategorySummaryItem } from '../utils/categorySummary';

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const fmtShare = (share: number) => `${(share * 100).toFixed(1).replace('.', ',')}%`;

/**
 * Resumo das despesas por categoria: total, participação no total e uma
 * barra proporcional à maior categoria. Sem despesas, não renderiza nada.
 */
export function CategorySummary({ items }: { items: CategorySummaryItem[] }) {
  if (items.length === 0) return null;
  const highest = items[0].total;

  return (
    <View style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">
        Despesas por categoria
      </Text>
      {items.map((item) => (
        <View
          key={item.category}
          style={styles.row}
          accessible
          accessibilityLabel={`${item.category}: ${fmt(item.total)}, ${fmtShare(item.share)} das despesas, ${item.count} ${item.count === 1 ? 'transação' : 'transações'}`}
        >
          <View style={styles.rowHeader}>
            <Text style={styles.category}>{item.category}</Text>
            <Text style={styles.total}>
              {fmt(item.total)} · {fmtShare(item.share)}
            </Text>
          </View>
          <View style={styles.track}>
            <View
              style={[styles.bar, { width: `${highest > 0 ? (item.total / highest) * 100 : 0}%` }]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, gap: 10 },
  title: { fontWeight: '700', fontSize: 16 },
  row: { gap: 4 },
  rowHeader: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  category: { fontWeight: '600', flex: 1 },
  total: { color: '#666' },
  track: { height: 6, borderRadius: 999, backgroundColor: '#e7ece7', overflow: 'hidden' },
  bar: { height: '100%', borderRadius: 999, backgroundColor: '#b3261e' },
});
