import { ProfitTagProps } from '@/lib/types/profit';
import { Text, View } from 'react-native';

export default function ProfitTag({ className, profit, outlined = false, label }: ProfitTagProps) {
  const isProfit = profit > 0;
  const containerClassName = [
    `${className} rounded-full px-3`,
    outlined
      ? ''
      : isProfit
        ? 'py-1.5 border border-green-200 bg-green-50'
        : 'py-1.5 border border-red-200 bg-red-50'
  ].join(' ');

  const textClassName = ['text-xs', isProfit ? 'text-green-600' : 'text-red-600'].join(' ');

  return (
    <View className={containerClassName}>
      <Text className={textClassName}>
        {isProfit ? '▲' : '▼'} {profit.toFixed(2)}% {label ?? ''}
      </Text>
    </View>
  );
}
