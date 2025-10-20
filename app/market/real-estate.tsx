import background from '@/assets/images/background-2.png';
import SearchIcon from '@/assets/svg/search.svg';
import RealEstateList from '@/components/business/Market/RealEstateList';
import SkeletonPropertyList from '@/components/business/Market/RealEstateSkeleton/SkeletonPropertyList';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { BaseInput } from '@/components/common/Input/BaseInput';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_25 } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useProperties } from '@/lib/api/realState/useRealState';
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RealEstateScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const {
    isLoading: isLoadingRealEstate,
    isFetching,
    data: realEstateData
  } = useProperties({
    variables: {
      search: debouncedSearch
    }
  });

  const isLoading = isLoadingRealEstate || isFetching;

  const handleSearchDebounce = useCallback((q: string) => {
    setDebouncedSearch(q);
  }, []);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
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

          <SafeAreaScrollView className="flex-1">
            {isLoading ? (
              <SkeletonPropertyList rows={3} />
            ) : (
              <RealEstateList properties={realEstateData?.properties || []} />
            )}
          </SafeAreaScrollView>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
