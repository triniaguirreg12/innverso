import { ProfitTagProps } from '@/lib/types/profit';
import cn from 'classnames';
import { Text, View } from 'react-native';

export default function ProfitTag({
  className,
  profit,
  outlined = false,
  rounded = true,
  label
}: ProfitTagProps) {
  const isProfit = profit >= 0;
  const containerClassName = cn('px-3', className, {
    'rounded-full': rounded,
    'rounded-md': !rounded,
    'border border-green-500': isProfit && !outlined,
    'border border-red-500': !isProfit && !outlined
  });

  const textClassName = ['text-xs', isProfit ? 'text-green-500' : 'text-red-500'].join(' ');

  return (
    <View className={containerClassName}>
      <Text className={textClassName}>
        {isProfit ? '▲' : '▼'} {profit.toFixed(2)}% {label ?? ''}
      </Text>
    </View>
  );
}
