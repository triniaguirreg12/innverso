import background from '@/assets/images/background-2.png';
import SearchIcon from '@/assets/svg/search.svg';
import { getColumnsForMarketEquities } from '@/components/business/Market/MarketEquitiesColumns';
import StockSummarySection from '@/components/business/Market/StockSummarySection';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { BaseInput } from '@/components/common/Input/BaseInput';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import SkeletonTable from '@/components/common/Table/components/SkeletonTable';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_25 } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { DEFAULT_STOCK_TICKERS, EQUITIES_TABLE_COLUMNS_TITLE } from '@/constants/stocks';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useStocks } from '@/lib/api/stocks';
import { StockMarketData } from '@/lib/types/market';
import { transformStocksToActionsData } from '@/utils/stock';
import { router } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, Text, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EquitiesScreen() {
  const { t: tPortfolio } = useTranslation(TRANSLATIONS_NAMESPACES.PORTFOLIO);
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const {
    isLoading: isLoadingStocks,
    isFetching,
    data: stocksData
  } = useStocks({
    variables: {
      tickers: DEFAULT_STOCK_TICKERS,
      search: debouncedSearch
    }
  });

  const isLoading = isLoadingStocks || isFetching;

  const columns = useMemo(() => getColumnsForMarketEquities(tPortfolio), [tPortfolio]);

  const currentData = useMemo(() => {
    if (!stocksData?.data) return { data: [] };
    return {
      data: transformStocksToActionsData(stocksData.data)
    };
  }, [stocksData]);

  const onRowTap = (row: StockMarketData) => {
    const stock = stocksData?.data.find(s => s.id === row.id);
    router.push({
      pathname: Screens.ACTIONS_DETAILS,
      params: {
        id: row.id,
        ticker: stock?.ticker || '',
        title: tMarket('equitiesTitle')
      }
    });
  };

  const handleSearchDebounce = useCallback((q: string) => {
    setDebouncedSearch(q);
  }, []);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <PrimaryAppBar title={tPortfolio('marketTitle')} />
            <View className="flex-1 px-5 pt-4">
              <View className="mb-4 space-y-4">
                <Text className="mb-4 text-xl font-medium text-primary-50">{tPortfolio('equitiesTitle')}</Text>
                <BaseInput
                  className="py-2"
                  value={searchInput}
                  onChangeText={setSearchInput}
                  hint={tPortfolio('searchPlaceholder')}
                  prefixIcon={
                    <SearchIcon width={dSizeX1_25} height={dSizeX1_25} color={ComponentColors.inputIcon} />
                  }
                  debounceDelay={500}
                  debounceAction={handleSearchDebounce}
                  debounceOnEmpty
                />
              </View>

              <SafeAreaScrollView className="flex-1">
                {isLoading ? (
                  <SkeletonTable rows={5} showHeaders={true} columnsTitles={EQUITIES_TABLE_COLUMNS_TITLE} />
                ) : (
                  <StockSummarySection data={currentData.data} columns={columns} onRowTap={onRowTap} />
                )}
              </SafeAreaScrollView>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
