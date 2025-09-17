import homeBackground from '@/assets/images/background-2.png';
import SearchIcon from '@/assets/svg/search.svg';
import StockSummarySection from '@/components/business/Market/StockSummarySection';
import PortfolioSummarySection from '@/components/business/PortfolioMain/components/PortfolioSummarySection';
import { PortfolioInfoTab } from '@/components/business/PortfolioMain/components/PortfolioTabs/components/PortfolioTab';
import { ActionsData, RealEstateData, StockMarketData } from '@/components/business/PortfolioMain/constants';
import { getColumns, getColumnsForMarketEquities } from '@/components/business/PortfolioMain/utils';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import { BaseInput } from '@/components/common/Input/BaseInput';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_25 } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useStocks } from '@/lib/api/stocks';
import { transformStocksToActionsData } from '@/utils/stock';
import { RelativePathString } from 'expo-router';
import { router } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ImageBackground, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EquitiesScreen() {
  const { t: tPortfolio } = useTranslation(TRANSLATIONS_NAMESPACES.PORTFOLIO);
  const [searchQuery, setSearchQuery] = useState('');
  const { data: stocksData } = useStocks();

  const columns = useMemo(() => getColumnsForMarketEquities(tPortfolio), [tPortfolio]);

  const currentData = useMemo(() => {
    if (!stocksData?.data) return { data: [] };
    return {
      data: transformStocksToActionsData(stocksData.data)
    };
  }, [stocksData]);

  const onRowTap = (row: StockMarketData) => {
    router.push(Screens.ACTIONS_DETAILS.replace('[id]', row.id) as RelativePathString);
  };

  const handleSearchDebounce = useCallback(
    (q: string) => {
      setSearchQuery(q);
    },
    [currentData]
  );

  const filteredStocks = useMemo(() => {
    if (!currentData?.data) return [];

    if (!searchQuery.trim()) {
      return currentData.data;
    }

    return currentData.data.filter(stock =>
      stock.displayName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [currentData?.data, searchQuery]);

  return (
    <View className="flex-1 bg-cod-gray">
      <ImageBackground
        source={homeBackground}
        className="absolute inset-0"
        resizeMode="cover"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tPortfolio('marketTitle')} />
        <View className="flex-1 px-5 pt-4">
          <View className="mb-4 space-y-4">
            <Text className="mb-4 text-xl font-medium text-primary-50">{tPortfolio('equitiesTitle')}</Text>
            <BaseInput
              className="py-2"
              value={searchQuery}
              onChangeText={setSearchQuery}
              hint={tPortfolio('searchPlaceholder')}
              prefixIcon={
                <SearchIcon width={dSizeX1_25} height={dSizeX1_25} color={ComponentColors.inputIcon} />
              }
              debounceDelay={200}
              debounceAction={handleSearchDebounce}
              debounceOnEmpty
            />
          </View>

          <SafeAreaScrollView className="flex-1">
            <StockSummarySection data={filteredStocks} columns={columns} onRowTap={onRowTap} />
          </SafeAreaScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}
