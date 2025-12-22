import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import PortfolioTab, { PortfolioInfoTab } from './components/PortfolioTab';

interface PortfolioTabsProps {
  activeTab: PortfolioInfoTab;
  onTabChange: (tab: PortfolioInfoTab) => void;
}

export default function PortfolioTabs({ activeTab, onTabChange }: PortfolioTabsProps) {
  const { t: tPortfolio } = useTranslation(TRANSLATIONS_NAMESPACES.PORTFOLIO);

  return (
    <View className="mb-6 flex-row justify-start gap-4">
      <PortfolioTab
        onTabChange={onTabChange}
        activeTab={activeTab}
        tabName={PortfolioInfoTab.ACTIONS}
        tPortfolio={tPortfolio}
      />
      <PortfolioTab
        onTabChange={onTabChange}
        activeTab={activeTab}
        tabName={PortfolioInfoTab.REAL_ESTATE}
        tPortfolio={tPortfolio}
      />
      {/* TODO: Add crypto tab when it is implemented */}
      {/* <PortfolioTab
        onTabChange={onTabChange}
        activeTab={activeTab}
        tabName={PortfolioInfoTab.CRYPTO}
        tPortfolio={tPortfolio}
      /> */}
    </View>
  );
}
