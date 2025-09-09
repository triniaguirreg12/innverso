import HomeIcon from '@/assets/svg/home.svg';
import MarketIcon from '@/assets/svg/market.svg';
import PortfolioIcon from '@/assets/svg/portfolio.svg';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { Tab } from '@/lib/types/tabs';
import { usePathname } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import TabItem from './TabItem';

export default function TabBar() {
  const pathname = usePathname();
  const { t } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);

  const tabs: Tab[] = [
    { href: '/home', label: t('home'), icon: HomeIcon },
    { href: '/portfolio', label: t('portfolio'), icon: PortfolioIcon },
    { href: '/market', label: t('market'), icon: MarketIcon }
  ];

  return (
    <View className="mx-4 mb-4 rounded-2xl bg-primary-gray px-4 pb-5 pt-2">
      <View className="flex-row items-center">
        {tabs.map(t => (
          <TabItem
            key={String(t.href)}
            href={t.href}
            label={t.label}
            Icon={t.icon}
            active={pathname === t.href}
          />
        ))}
      </View>
    </View>
  );
}
