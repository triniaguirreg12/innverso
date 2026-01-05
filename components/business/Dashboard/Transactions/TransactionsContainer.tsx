import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useTransactions } from '@/lib/api/transactions/useTransactions';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';
import { DashboardTransactionItem } from './DashboardTransactionItem';

export default function TransactionsContainer() {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);
  const { data } = useTransactions();
  const router = useRouter();

  const transactions = data?.transactions ?? [];

  if (transactions.length === 0) return null;

  const handleViewAll = () => {
    router.push('/(tabs)/transactions');
  };

  return (
    <View className="rounded-3xl border border-white bg-black">
      <TouchableOpacity onPress={handleViewAll} activeOpacity={0.7}>
        <View className="flex-row items-center justify-between px-5 py-4">
          <Text className="text-lg font-semibold text-white">{tDashboard('transactions')}</Text>
          <Text className="text-sm text-secondary-400">{tDashboard('viewAll')}</Text>
        </View>
      </TouchableOpacity>

      <View className="h-px w-full bg-separator" />

      <View className="px-5 py-2">
        {transactions.slice(0, 5).map((transaction, i) => (
          <View key={transaction.id}>
            {i > 0 && <View className="h-px bg-separator" />}
            <DashboardTransactionItem transaction={transaction} />
          </View>
        ))}
      </View>
    </View>
  );
}
