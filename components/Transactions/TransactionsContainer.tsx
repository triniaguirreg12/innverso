import { Text, View } from "react-native";
import TransactionItem from "./TransactionItem";


const transactions = [
  { title: 'Compra – APPLE', ticker: 'AAPL', amount: '$1,200', change: '+5.80%', up: true },
  { title: 'Compra – Tesla', ticker: 'TSLA', amount: '$1,200', change: '-5.80%', up: false },
  { title: 'Compra – Tesla', ticker: 'TSLA', amount: '$1,200', change: '+5.80%', up: true },
];  

export default function TransactionsContainer() {
    return (
        <View className="rounded-2xl p-4 border border-neutral-200 bg-white">
          <Text className="text-lg font-semibold text-neutral-900">Transacciones</Text>
          <Text className="text-xs text-neutral-500 mt-2">11 de Agosto</Text>

          {transactions.map((t, i) => (
            <TransactionItem t={t} key={i} />
          ))}
        </View>
    )
}