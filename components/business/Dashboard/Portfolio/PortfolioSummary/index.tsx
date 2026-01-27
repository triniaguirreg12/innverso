import { PORTFOLIO_TIME_PERIODS } from '@/constants/portfolio';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { usePortfolioProfitPercentage, usePortfolioTotal } from '@/lib/store';
import { GetPortfolioResponse, PortfolioSnapshot, PortfolioTimePeriodType } from '@/lib/types/portfolio';
import { filterHistoryByPeriod } from '@/utils/portfolio';
import { formatUsdValue } from '@/utils/format';
import { router } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import Button from '../../../../common/Button';
import GraphTimePeriods from '../../../../common/GraphTimePeriods';
import ProfitTag from '../../../../common/ProfitTag/ProfitTag';
import PortfolioGraph from '../PortfolioGraph';

interface PortfolioSummaryProps {
  portfolioData: GetPortfolioResponse | undefined;
  setScrollable: (scrollable: boolean) => void;
}

export default function PortfolioSummary({ portfolioData, setScrollable }: PortfolioSummaryProps) {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);

  const portfolioTotal = usePortfolioTotal();
  const profitPercentage = usePortfolioProfitPercentage();

  const [selectedSnapshot, setSelectedSnapshot] = useState<PortfolioSnapshot | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<PortfolioTimePeriodType>(
    PortfolioTimePeriodType.DAILY
  );

  const history = portfolioData?.history ?? [];
  const intradayHistory = portfolioData?.intradayHistory ?? [];

  const availablePeriods = useMemo(() => {
    const periods = intradayHistory.length >= 2
      ? PORTFOLIO_TIME_PERIODS
      : PORTFOLIO_TIME_PERIODS.filter(period => period.type === PortfolioTimePeriodType.DAILY);
    
    return periods.map(period => ({
      ...period,
      label: tDashboard(period.translationKey)
    }));
  }, [intradayHistory.length, tDashboard]);

  useEffect(() => {
    if (intradayHistory.length < 2 && selectedPeriod === PortfolioTimePeriodType.INTRADAY) {
      setSelectedPeriod(PortfolioTimePeriodType.DAILY);
    }
  }, [intradayHistory.length, selectedPeriod]);

  const filteredHistory = useMemo(() => {
    return filterHistoryByPeriod(history, intradayHistory, selectedPeriod);
  }, [history, intradayHistory, selectedPeriod]);

  const displayValue = useMemo(() => {
    if (selectedSnapshot) {
      return selectedSnapshot.totalPortfolioValue;
    }
    return portfolioTotal;
  }, [selectedSnapshot, portfolioTotal]);

  const displayPercentage = useMemo(() => {
    if (selectedSnapshot && filteredHistory.length > 0) {
      const initialValue = filteredHistory[filteredHistory.length - 1].totalPortfolioValue;
      const selectedValue = selectedSnapshot.totalPortfolioValue;
      return initialValue > 0 ? ((selectedValue - initialValue) / initialValue) * 100 : 0;
    }
    if (selectedPeriod === PortfolioTimePeriodType.INTRADAY && intradayHistory.length >= 2) {
      return portfolioData?.intradayPercentageChange ?? 0;
    }
    return profitPercentage;
  }, [selectedSnapshot, filteredHistory, selectedPeriod, portfolioData?.intradayPercentageChange, profitPercentage, intradayHistory.length]);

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
      {filteredHistory.length >= 2 && (
        <>
          <PortfolioGraph
            history={filteredHistory}
            onPointSelected={handlePointSelected}
            setScrollable={setScrollable}
            selectedPeriod={selectedPeriod}
          />
          {availablePeriods.length > 1 && (
            <GraphTimePeriods
              selectedPeriod={selectedPeriod}
              setSelectedPeriod={setSelectedPeriod}
              timePeriods={availablePeriods}
              compact
              className="-mt-6"
            />
          )}
        </>
      )}
    </View>
  );
}
