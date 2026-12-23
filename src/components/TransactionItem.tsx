import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Transaction } from '../types/transaction';
export function TransactionItem({item,onRemove}:{item:Transaction;onRemove:(id:string)=>void}){
  const sign=item.type==='income'?'+':'-';
  return <View style={styles.row}>
    <View style={{flex:1}}><Text style={styles.title}>{item.title}</Text><Text style={styles.meta}>{item.category} · {new Date(item.date).toLocaleDateString('pt-BR')}</Text></View>
    <Text style={item.type==='income'?styles.income:styles.expense}>{sign} {item.amount.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</Text>
    <Pressable onPress={()=>onRemove(item.id)} hitSlop={8} accessibilityRole="button" accessibilityLabel={`Excluir transação ${item.title}`}><Text style={styles.remove}>×</Text></Pressable>
  </View>;
}
const styles=StyleSheet.create({row:{flexDirection:'row',alignItems:'center',gap:12,backgroundColor:'#fff',borderRadius:12,padding:14},title:{fontWeight:'600',fontSize:16},meta:{color:'#666'},income:{color:'#137333',fontWeight:'700'},expense:{color:'#b3261e',fontWeight:'700'},remove:{fontSize:22,color:'#888',paddingHorizontal:4}});
