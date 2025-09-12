import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import PieChartSection from './components/PieChartSection';
import PortfolioSummarySection from './components/PortfolioSummarySection';
import PortfolioTabs from './components/PortfolioTabs';
import { PortfolioInfoTab } from './components/PortfolioTabs/components/PortfolioTab';
import TokensInformationSection from './components/TokensInformationSection';
import {
  PORTFOLIO_ACCIONES_MOCKED_PIE_CHART_DATA,
  PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA
} from './constants';
import { getColumns } from './utils';

export default function PortfolioMain() {
  const [activeTab, setTab] = useState<PortfolioInfoTab>(PortfolioInfoTab.ACTIONS);
  const { t: tPortfolio } = useTranslation(TRANSLATIONS_NAMESPACES.PORTFOLIO);

  const columns = useMemo(() => getColumns(activeTab, tPortfolio), [tPortfolio, activeTab]);

  const currentData = useMemo(() => {
    return activeTab === PortfolioInfoTab.ACTIONS
      ? PORTFOLIO_ACCIONES_MOCKED_PIE_CHART_DATA
      : PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA;
  }, [activeTab]);

  return (
    <View className="flex-1 bg-main-background pb-10">
      <PortfolioTabs activeTab={activeTab} onTabChange={setTab} />
      <PieChartSection data={currentData.data} percentageYielded={currentData.percentageYielded} />
      <PortfolioSummarySection data={currentData.data} columns={columns} />
      <TokensInformationSection show={currentData.type === PortfolioInfoTab.REAL_ESTATE} />
    </View>
  );
}
