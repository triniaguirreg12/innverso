import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_375 } from '@/constants/dimensions';
import { Link } from 'expo-router';
import { Pressable, Text } from 'react-native';

export default function TabItem({
  href,
  label,
  Icon,
  active
}: {
  href: string;
  label: string;
  Icon: React.FC<any>;
  active: boolean;
}) {
  return (
    <Link href={href as any} asChild>
      <Pressable accessibilityRole="button" className={`flex-1 items-center justify-center py-2`}>
        <Icon
          height={dSizeX1_375}
          width={dSizeX1_375}
          color={active ? ComponentColors.menuItemActive : ComponentColors.menuItemInactive}
        />
        <Text className={`mt-1 text-xs ${active ? 'text-menu-item-active' : 'text-menu-item-inactive'}`}>
          {label}
        </Text>
      </Pressable>
    </Link>
  );
}
