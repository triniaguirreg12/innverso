import homeBackground from '@/assets/images/background-2.png';
import SearchIcon from '@/assets/svg/search.svg';
import RealEstateList from '@/components/business/Market/RealEstateList';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import { BaseInput } from '@/components/common/Input/BaseInput';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_25 } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useRealEstate } from '@/lib/api/realState/useRealState';
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ImageBackground, Text, View } from 'react-native';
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
    <View className="bg-cod-gray flex-1">
      <ImageBackground
        source={homeBackground}
        className="absolute inset-0"
        resizeMode="cover"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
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
            <RealEstateList properties={filteredProperties} />
          </SafeAreaScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}
