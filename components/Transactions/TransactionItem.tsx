import { Text, View } from "react-native";

export default function TransactionItem({ t }: { t: { title: string, ticker: string, amount: string, change: string, up: boolean } }) {
    return (
        <View className="flex-row items-center gap-x-3 py-3">
              <View className="w-7 h-7 rounded-full bg-neutral-300" />
              <View className="flex-1">
                <Text className="text-base font-semibold text-neutral-900">{t.title}</Text>
                <Text className="text-xs text-neutral-500">{t.ticker}</Text>
              </View>
              <View className="items-end">
                <Text className="text-base font-semibold text-neutral-900">{t.amount}</Text>
                <Text className={`text-xs ${t.up ? 'text-green-600' : 'text-red-600'}`}>
                  {t.up ? '▲' : '▼'} {t.change}
                </Text>
              </View>
            </View>
    )
}