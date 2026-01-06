import background from '@/assets/images/background-2.png';
import {
  TransactionDetailsAmount,
  TransactionDetailsHeader,
  TransactionDetailsInfo,
  TransactionDetailsPending,
  TransactionDetailsStock
} from '@/components/business/TransactionDetails';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { Transaction } from '@/lib/types/transactions';
import { useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TransactionDetailsScreen() {
  const { t } = useTranslation(TRANSLATIONS_NAMESPACES.TRANSACTIONS);
  const params = useLocalSearchParams<{ id: string; transaction: string }>();

  const transaction = useMemo((): Transaction | null => {
    if (params.transaction) {
      try {
        return JSON.parse(params.transaction) as Transaction;
      } catch {
        return null;
      }
    }
    return null;
  }, [params.transaction]);

  if (!transaction) {
    return null;
  }

  const isPending = transaction.status === 'pending';
  const isStockTransaction = (transaction.type === 'buy_stock' || transaction.type === 'sell_stock') && transaction.stock_order;

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1">
        <PrimaryAppBar title={t('transactionDetails')} />
        <SafeAreaScrollView
          contentContainerClassName="px-5 pt-2 pb-8"
          contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT + 20 }}
        >
          <View className="rounded-3xl border border-white bg-black">
            <TransactionDetailsHeader createdAt={transaction.created_at} status={transaction.status} />

            <TransactionDetailsAmount
              amount={transaction.amount}
              currencyType={transaction.currency_type}
              type={transaction.type}
              status={transaction.status}
            />

            {isPending && <TransactionDetailsPending />}

            {!isPending && (
              <TransactionDetailsInfo
                id={transaction.id}
                amount={transaction.amount}
                fee={transaction.fee}
                currencyType={transaction.currency_type}
                status={transaction.status}
                type={transaction.type}
                bankName={transaction.bank_account_name}
              />
            )}

            <View className="h-4" />
          </View>

          {isStockTransaction && transaction.stock_order && (
            <TransactionDetailsStock
              stockOrder={transaction.stock_order}
              currencyType={transaction.currency_type}
            />
          )}
        </SafeAreaScrollView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

