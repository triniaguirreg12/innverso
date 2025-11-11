import background from '@/assets/images/background-2.png';
import SearchIcon from '@/assets/svg/search.svg';
import RealEstateItem from '@/components/business/Market/RealEstateItem';
import SkeletonPropertyList from '@/components/business/Market/RealEstateSkeleton/SkeletonPropertyList';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { BaseInput } from '@/components/common/Input/BaseInput';
import EmptySearchComponent from '@/components/common/Table/components/EmptyTableStatus';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_25 } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useInfiniteProperties } from '@/lib/api/realState/useRealState';
import { PropertyInList } from '@/lib/types/realEstate';
import { FlashList } from '@shopify/flash-list';
import { router } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, Text, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RealEstateScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const { data, isLoading, isFetchingNextPage, fetchNextPage, hasNextPage } = useInfiniteProperties({
    variables: {
      search: debouncedSearch
    }
  });

  const properties = useMemo(() => {
    return data?.pages.flatMap(page => page.properties) ?? [];
  }, [data]);

  const handleSearchDebounce = useCallback((q: string) => {
    setDebouncedSearch(q);
  }, []);

  const handleItemPress = useCallback((item: PropertyInList) => {
    router.push({
      pathname: Screens.MARKET_REAL_ESTATE_DETAILS,
      params: {
        propertyId: item.id
      }
    });
  }, []);

  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const renderItem = useCallback(
    ({ item }: { item: PropertyInList }) => (
      <View className="mb-3">
        <RealEstateItem data={item} onPress={() => handleItemPress(item)} />
      </View>
    ),
    [handleItemPress]
  );

  const renderFooter = useCallback(() => {
    if (!isFetchingNextPage) return null;
    return <SkeletonPropertyList rows={1} />;
  }, [isFetchingNextPage]);

  const renderEmptyComponent = useCallback(() => {
    if (isLoading) return null;
    return (
      <EmptySearchComponent
        title={tMarket('noPropertiesFound')}
        description={tMarket('tryDifferentSearch')}
      />
    );
  }, [isLoading]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <PrimaryAppBar title={tMarket('title')} />
            <View className="flex-1 px-5 pt-4">
              <View className="mb-4 space-y-4">
                <Text className="mb-4 text-xl font-medium text-primary-50">{tMarket('realEstateTitle')}</Text>
                <BaseInput
                  className="py-2"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  hint={tMarket('searchPlaceholder')}
                  prefixIcon={
                    <SearchIcon width={dSizeX1_25} height={dSizeX1_25} color={ComponentColors.inputIcon} />
                  }
                  debounceDelay={200}
                  debounceAction={handleSearchDebounce}
                  debounceOnEmpty
                />
              </View>

              {isLoading ? (
                <SkeletonPropertyList rows={3} />
              ) : (
                <FlashList
                  data={properties}
                  renderItem={renderItem}
                  keyExtractor={item => item.id.toString()}
                  onEndReached={handleLoadMore}
                  onEndReachedThreshold={0.5}
                  ListFooterComponent={renderFooter}
                  ListEmptyComponent={renderEmptyComponent}
                  showsVerticalScrollIndicator={false}
                />
              )}
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
