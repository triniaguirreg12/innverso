import { ProfitTagProps } from '@/lib/types/profit';
import cn from 'classnames';
import { Text, View } from 'react-native';

export default function ProfitTag({
  className,
  profit,
  outlined = false,
  rounded = true,
  label,
  needsPadding = true
}: ProfitTagProps) {
  const isProfit = profit >= 0;
  const containerClassName = cn('flex-row items-center justify-center', className, {
    'rounded-full': rounded,
    'rounded-md': !rounded,
    'border border-green-500 bg-tag-green/5': isProfit && !outlined,
    'border border-red-500 bg-tag-red/5': !isProfit && !outlined,
    'pl-3 pr-1': needsPadding
  });

  const textClassName = ['text-sm', isProfit ? 'text-green-500' : 'text-red-500'].join(' ');

  return (
    <View className={containerClassName}>
      <Text className={textClassName}>
        {isProfit ? '▲' : '▼'} {profit.toFixed(2)}% {label ?? ''}
      </Text>
    </View>
  );
}
