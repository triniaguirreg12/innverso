import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { StockOrder } from '@/lib/types/transactions';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

interface TransactionDetailsStockProps {
  stockOrder: StockOrder;
  currencyType: string;
}

export const TransactionDetailsStock: React.FC<TransactionDetailsStockProps> = ({
  stockOrder,
  currencyType
}) => {
  const { t } = useTranslation(TRANSLATIONS_NAMESPACES.TRANSACTIONS);

  const currencySymbol = currencyType === 'USD' || currencyType === 'USDs' ? '$' : currencyType;

  const formatAmount = (value: number): string => {
    return value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const InfoRow = ({ label, value }: { label: string; value: string }) => (
    <View className="flex-row items-start justify-between py-2">
      <Text className="shrink-0 text-base text-neutral-400">{label}</Text>
      <Text className="ml-2 shrink text-right text-base font-semibold text-white">{value}</Text>
    </View>
  );

  return (
    <View className="mt-4 rounded-3xl border border-white bg-black p-4">
      <Text className="mb-3 text-base font-semibold text-white">{t('stockDetails')}</Text>

      <InfoRow label={t('stockName')} value={stockOrder.stock_name} />

      <InfoRow label={t('quantity')} value={stockOrder.quantity.toString()} />

      <InfoRow
        label={t('pricePerStock')}
        value={`${currencySymbol} ${formatAmount(stockOrder.price_per_stock)}`}
      />

      <InfoRow label={t('orderSide')} value={stockOrder.side} />

      {stockOrder.contract_id && <InfoRow label={t('contractId')} value={stockOrder.contract_id} />}
    </View>
  );
};

