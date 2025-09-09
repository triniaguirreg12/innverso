import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { Tabs } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import HomeIcon from '@/assets/svg/home.svg';
import PortfolioIcon from '@/assets/svg/portfolio.svg';
import MarketIcon from '@/assets/svg/market.svg';
import TabBar from '@/components/common/Tabs/TabBar';

export default function TabLayout() {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  return (
    <Tabs tabBar={props => <TabBar {...props} />}>
      <Tabs.Screen
        name="index"
        options={() => ({
          headerShown: false,
          title: tCommon('home'),
          tabBarIcon: HomeIcon
        })}
      />
      <Tabs.Screen
        name="portfolio"
        options={() => ({
          headerShown: false,
          title: tCommon('portfolio'),
          tabBarIcon: PortfolioIcon
        })}
      />
      <Tabs.Screen
        name="market"
        options={() => ({
          headerShown: false,
          title: tCommon('market'),
          tabBarIcon: MarketIcon
        })}
      />
    </Tabs>
  );
}
