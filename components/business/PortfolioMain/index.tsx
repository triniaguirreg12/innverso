import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { ActionsData, RealEstateData } from '@/lib/types/market';
import { RelativePathString, router } from 'expo-router';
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
  PORTFOLIO_CRYPTO_MOCKED_PIE_CHART_DATA,
  PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA
} from './constants';
import { getColumns } from './utils';

export default function PortfolioMain() {
  const [activeTab, setTab] = useState<PortfolioInfoTab>(PortfolioInfoTab.ACTIONS);
  const { t: tPortfolio } = useTranslation(TRANSLATIONS_NAMESPACES.PORTFOLIO);

  const columns = useMemo(() => getColumns(activeTab, tPortfolio), [tPortfolio, activeTab]);

  const currentData = useMemo(() => {
    if (activeTab === PortfolioInfoTab.CRYPTO) return PORTFOLIO_CRYPTO_MOCKED_PIE_CHART_DATA;
    if (activeTab === PortfolioInfoTab.REAL_ESTATE) return PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA;
    return PORTFOLIO_ACCIONES_MOCKED_PIE_CHART_DATA;
  }, [activeTab]);

  const onRowTap = (row: RealEstateData | ActionsData) => {
    if (activeTab === PortfolioInfoTab.REAL_ESTATE) return;

    router.push({
      pathname: Screens.ACTIONS_DETAILS,
      params: {
        id: row.id.toString(),
        title: tPortfolio('title')
      }
    });
  };

  return (
    <View className="flex-1 pb-10">
      <PortfolioTabs activeTab={activeTab} onTabChange={setTab} />
      <PieChartSection data={currentData.data} percentageYielded={currentData.percentageYielded} />
      <PortfolioSummarySection data={currentData.data} columns={columns} onRowTap={onRowTap} />
      <TokensInformationSection show={currentData.type === PortfolioInfoTab.REAL_ESTATE} />
    </View>
  );
}
