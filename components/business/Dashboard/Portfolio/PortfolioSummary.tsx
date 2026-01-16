import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { usePortfolioProfitPercentage, usePortfolioTotal } from '@/lib/store';
import { GetPortfolioResponse, PortfolioSnapshot } from '@/lib/types/portfolio';
import { formatUsdValue } from '@/utils/format';
import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import Button from '../../../common/Button';
import ProfitTag from '../../../common/ProfitTag/ProfitTag';
import PortfolioGraph from './PortfolioGraph';

interface PortfolioSummaryProps {
  portfolioData: GetPortfolioResponse | undefined;
  setScrollable: (scrollable: boolean) => void;
}

export default function PortfolioSummary({ portfolioData, setScrollable }: PortfolioSummaryProps) {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);

  const portfolioTotal = usePortfolioTotal();
  const profitPercentage = usePortfolioProfitPercentage();

  const [selectedSnapshot, setSelectedSnapshot] = useState<PortfolioSnapshot | null>(null);

  const history = portfolioData?.history ?? [];

  const displayValue = useMemo(() => {
    if (selectedSnapshot) {
      return selectedSnapshot.totalPortfolioValue;
    }
    return portfolioTotal;
  }, [selectedSnapshot, portfolioTotal]);

  const displayPercentage = useMemo(() => {
    if (selectedSnapshot && history.length > 0) {
      const initialValue = history[history.length - 1].totalPortfolioValue;
      const selectedValue = selectedSnapshot.totalPortfolioValue;
      return initialValue > 0 ? ((selectedValue - initialValue) / initialValue) * 100 : 0;
    }
    return profitPercentage;
  }, [selectedSnapshot, history, profitPercentage]);

  const handleViewDetailPress = useCallback(() => {
    router.push(Screens.PORTFOLIO);
  }, []);

  const handlePointSelected = useCallback((snapshot: PortfolioSnapshot | null) => {
    setSelectedSnapshot(snapshot);
  }, []);

  return (
    <View className="items-center gap-y-5 rounded-2xl pt-3">
      <View className="flex-row items-center gap-x-2">
        <Text className="text-2xl font-medium text-white">{tDashboard('portfolio')}</Text>
      </View>
      <Text className="text-5xl font-bold tracking-tight text-white">
        {tDashboard('usdValue', {
          value: formatUsdValue(displayValue, 2, false)
        })}
      </Text>
      <ProfitTag profit={displayPercentage} className="h-8" />
      <View className="flex-row gap-x-3">
        <Button
          intent="primary"
          title={tDashboard('viewDetail')}
          className="w-52"
          onPress={handleViewDetailPress}
        />
      </View>
      {history.length >= 2 && (
        <PortfolioGraph
          history={history}
          onPointSelected={handlePointSelected}
          setScrollable={setScrollable}
        />
      )}
    </View>
  );
}
