import cn from 'classnames';
import { View } from 'react-native';

export interface SeparatorProps {
  className?: string;
}

export default function Separator({ className }: SeparatorProps) {
  return <View className={cn('w-full bg-separator', className, { 'h-[1px]': !className?.includes('h-') })} />;
}
