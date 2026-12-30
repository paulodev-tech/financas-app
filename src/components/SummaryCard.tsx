import { StyleSheet, Text, View } from 'react-native';
const fmt=(v:number)=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export function SummaryCard({income,expense,balance}:{income:number;expense:number;balance:number}){
  return <View style={styles.card}>
    <Text style={styles.label}>Saldo</Text><Text style={styles.balance}>{fmt(balance)}</Text>
    <View style={styles.row}><Text style={styles.income}>Receitas {fmt(income)}</Text><Text style={styles.expense}>Despesas {fmt(expense)}</Text></View>
  </View>;
}
const styles=StyleSheet.create({card:{backgroundColor:'#123524',borderRadius:16,padding:20,gap:6},label:{color:'#b7d8c4'},balance:{color:'#fff',fontSize:32,fontWeight:'700'},row:{flexDirection:'row',justifyContent:'space-between'},income:{color:'#7ee2a8'},expense:{color:'#ffb3ab'}});
