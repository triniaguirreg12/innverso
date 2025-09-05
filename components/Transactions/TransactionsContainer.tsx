import { Text, View } from "react-native";
import TransactionItem from "./TransactionItem";
import { TRANSLATIONS_NAMESPACES } from "@/constants/translations";
import { useTranslation } from "react-i18next";
import { useTransactions } from "@/lib/api/transactions/useTransactions";
import type { TransactionListItem } from "@/lib/types/transactions";

export default function TransactionsContainer() {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);
  const { data } = useTransactions();

  return (
    <View className="rounded-2xl p-4 border border-neutral-200 bg-white">
      <Text className="text-lg font-semibold text-neutral-900">
        {tDashboard("transactions")}
      </Text>
      <Text className="text-xs text-neutral-500 mt-2">
        {tDashboard("date", {
          date: "2025-01-01",
        })}
      </Text>

      {(data?.data ?? []).map((transaction: TransactionListItem, i: number) => (
        <TransactionItem transaction={transaction} key={i} />
      ))}
    </View>
  );
}
