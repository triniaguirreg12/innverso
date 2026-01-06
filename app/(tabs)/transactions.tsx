import background from '@/assets/images/background-2.png';
import {
  TransactionMonthSelector,
  TransactionSearchInput,
  TransactionsList
} from '@/components/business/Transactions';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import PullToRefreshWrapper from '@/components/common/PullToRefreshWrapper';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useTransactionsWithSearch } from '@/lib/api/transactions';
import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TransactionsScreen() {
  const { t } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);

  const {
    transactions,
    isLoading,
    isLoadingMore,
    hasMore,
    searchTerm,
    selectedMonthIndex,
    months,
    setSearchTerm,
    setSelectedMonthIndex,
    loadMore,
    refresh
  } = useTransactionsWithSearch();

  const handleScroll = useCallback(
    (event: any) => {
      const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
      const isCloseToBottom = layoutMeasurement.height + contentOffset.y >= contentSize.height - 100;

      if (isCloseToBottom && hasMore && !isLoadingMore) {
        loadMore();
      }
    },
    [hasMore, isLoadingMore, loadMore]
  );

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1">
        <PrimaryAppBar title={t('transactions')} buildDefaultLeading={false} />
        <View className="flex-1" style={{ paddingBottom: TAB_BAR_HEIGHT }}>
          <PullToRefreshWrapper onRefresh={refresh}>
            <ScrollView
              className="flex-1"
              showsVerticalScrollIndicator={false}
              onScroll={handleScroll}
              scrollEventThrottle={400}
            >
              <View className="px-5 pb-4 pt-4">
                <TransactionSearchInput
                  value={searchTerm}
                  onSearch={setSearchTerm}
                  disabled={isLoading}
                />
              </View>

              <View className="pb-4">
                <TransactionMonthSelector
                  months={months}
                  selectedIndex={selectedMonthIndex}
                  onSelect={setSelectedMonthIndex}
                  disabled={isLoading}
                />
              </View>

              <TransactionsList
                transactions={transactions}
                isLoading={isLoading}
                isLoadingMore={isLoadingMore}
                hasMore={hasMore}
                onLoadMore={loadMore}
              />
            </ScrollView>
          </PullToRefreshWrapper>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

