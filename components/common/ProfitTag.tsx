import { ProfitTagProps } from '@/lib/types/profit';
import cn from 'classnames';
import { Text, View } from 'react-native';

export default function ProfitTag({
  className,
  profit,
  outlined = false,
  rounded = false,
  label
}: ProfitTagProps) {
  const isProfit = profit >= 0;
  const containerClassName = cn('px-3', className, {
    'rounded-full': rounded,
    'rounded-md': !rounded,
    'border border-green-200 bg-green-50': isProfit && !outlined,
    'border border-red-200 bg-red-50': !isProfit && !outlined
  });

  const textClassName = ['text-xs', isProfit ? 'text-green-600' : 'text-red-600'].join(' ');

  return (
    <View className={containerClassName}>
      <Text className={textClassName}>
        {isProfit ? '▲' : '▼'} {profit.toFixed(2)}% {label ?? ''}
      </Text>
    </View>
  );
}
