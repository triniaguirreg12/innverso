import SearchIcon from '@/assets/svg/search.svg';
import RealEstateList from '@/components/business/Market/RealEstateList';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import { BaseInput } from '@/components/common/Input/BaseInput';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { dSizeX1_25 } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useRealEstate } from '@/lib/api/realState/useRealState';
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RealEstateScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const [searchQuery, setSearchQuery] = useState('');

  const { data } = useRealEstate();

  const handleSearchDebounce = useCallback(
    (q: string) => {
      setSearchQuery(q);
    },
    [data]
  );

  const filteredProperties = useMemo(() => {
    if (!data?.data) return [];

    if (!searchQuery.trim()) {
      return data.data;
    }

    return data.data.filter(property => property.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [data?.data, searchQuery]);

  return (
    <SafeAreaView className="flex-1 bg-main-background">
      <PrimaryAppBar title={tMarket('realEstateTitle')} />
      <View className="flex-1 px-5 pt-4">
        <View className="mb-4 space-y-4">
          <Text className="text-base text-neutral-900">{tMarket('realEstateTitle')}</Text>
          <BaseInput
            className="py-2"
            value={searchQuery}
            onChangeText={setSearchQuery}
            hint={tMarket('searchPlaceholder')}
            prefixIcon={<SearchIcon width={dSizeX1_25} height={dSizeX1_25} />}
            debounceDelay={200}
            debounceAction={handleSearchDebounce}
            debounceOnEmpty
          />
        </View>

        <SafeAreaScrollView className="flex-1">
          <RealEstateList properties={filteredProperties} />
        </SafeAreaScrollView>
      </View>
    </SafeAreaView>
  );
}
