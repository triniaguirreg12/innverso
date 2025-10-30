import PullToRefreshWrapper from '@/components/common/PullToRefreshWrapper';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { usePortfolio } from '@/lib/api/portfolio';
import { ActionsData, CryptoData, RealEstateData } from '@/lib/types/market';
import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { SkeletonPortfolioMain } from './Skeleton';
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
import { getColumns, mapPortfolioToActionsData, mapPortfolioToRealEstateData } from './utils';

export default function PortfolioMain() {
  const [activeTab, setTab] = useState<PortfolioInfoTab>(PortfolioInfoTab.ACTIONS);

  const { t: tPortfolio } = useTranslation(TRANSLATIONS_NAMESPACES.PORTFOLIO);
  const { data: portfolio, isLoading, refetch } = usePortfolio();

  const columns = useMemo(() => getColumns(activeTab, tPortfolio), [tPortfolio, activeTab]);

  const handleRefresh = useCallback(async () => {
    await refetch();
  }, [refetch]);

  const currentData = useMemo(() => {
    if (activeTab === PortfolioInfoTab.CRYPTO) return PORTFOLIO_CRYPTO_MOCKED_PIE_CHART_DATA;

    if (portfolio) {
      if (activeTab === PortfolioInfoTab.REAL_ESTATE) return mapPortfolioToRealEstateData(portfolio);
      if (activeTab === PortfolioInfoTab.ACTIONS) return mapPortfolioToActionsData(portfolio);
    }

    return PORTFOLIO_ACCIONES_MOCKED_PIE_CHART_DATA;
  }, [activeTab, portfolio]);

  const onRowTap = (row: RealEstateData | ActionsData | CryptoData) => {
    if (activeTab === PortfolioInfoTab.REAL_ESTATE) {
      return router.push({
        pathname: Screens.MARKET_REAL_ESTATE_DETAILS,
        params: {
          propertyId: row.id.toString()
        }
      });
    }

    if (activeTab === PortfolioInfoTab.ACTIONS) {
      router.push({
        pathname: Screens.ACTIONS_DETAILS,
        params: {
          id: row.id.toString(),
          ticker: (row as ActionsData).ticker,
          title: tPortfolio('title')
        }
      });
    } else {
      router.push({
        pathname: Screens.ACTIONS_DETAILS,
        params: {
          id: row.id.toString(),
          title: tPortfolio('title')
        }
      });
    }
  };

  if (isLoading && [PortfolioInfoTab.ACTIONS, PortfolioInfoTab.REAL_ESTATE].includes(activeTab)) {
    return (
      <View className="flex-1 pb-10">
        <PortfolioTabs activeTab={activeTab} onTabChange={setTab} />
        <SkeletonPortfolioMain />
      </View>
    );
  }

  return (
    <View className="flex-1 pb-1">
      <PortfolioTabs activeTab={activeTab} onTabChange={setTab} />
      <PullToRefreshWrapper
        onRefresh={handleRefresh}
        enabled={[PortfolioInfoTab.ACTIONS, PortfolioInfoTab.REAL_ESTATE].includes(activeTab)}
      >
        <PieChartSection data={currentData.data} percentageYielded={currentData.percentageYielded} />
        <PortfolioSummarySection data={currentData.data} columns={columns} onRowTap={onRowTap} />
        <TokensInformationSection show={currentData.type === PortfolioInfoTab.REAL_ESTATE} />
      </PullToRefreshWrapper>
    </View>
  );
}
