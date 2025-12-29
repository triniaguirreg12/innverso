import EyeIcon from '@/assets/svg/eye.svg';
import { ComponentColors } from '@/constants/Colors';
import { dSize } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCurrentBalance, usePortfolioProfitPercentage, usePortfolioTotal } from '@/lib/store';
import { router } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import Button from '../../../common/Button';
import ProfitTag from '../../../common/ProfitTag/ProfitTag';

export default function PortfolioSummary() {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);

  const portfolioTotal = usePortfolioTotal();
  const currentBalance = useCurrentBalance();
  const profitPercentage = usePortfolioProfitPercentage();
  const combinedTotal = useMemo(
    () => portfolioTotal + currentBalance,
    [portfolioTotal, currentBalance]
  );

  const handleViewDetailPress = useCallback(() => {
    router.push(Screens.PORTFOLIO);
  }, []);

  return (
    <View className="items-center gap-y-5 rounded-2xl pb-5 pt-3">
      <View className="flex-row items-center gap-x-2">
        <Text className="text-2xl font-medium text-white">{tDashboard('portfolio')}</Text>
        <EyeIcon height={dSize} width={dSize} color={ComponentColors.white} />
      </View>
      <Text className="text-5xl font-bold tracking-tight text-white">
        {tDashboard('usdValue', {
          value: combinedTotal.toFixed(2)
        })}
      </Text>
      <ProfitTag profit={profitPercentage} className="h-8" />
      <View className="flex-row gap-x-3">
        <Button
          intent="primary"
          title={tDashboard('viewDetail')}
          className="w-52"
          onPress={handleViewDetailPress}
        />
      </View>
    </View>
  );
}
