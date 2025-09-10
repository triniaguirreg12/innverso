import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import { BaseInput } from '@/components/common/Input/BaseInput';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import React, { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import SearchIcon from '@/assets/svg/search.svg';

export default function RealEstateScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchDebounce = useCallback((q: string) => {
    console.log('Searching for:', q);
  }, []);

  return (
    <SafeAreaView className="bg-main-background flex-1">
      <PrimaryAppBar title={tMarket('realEstateTitle')} />
      <SafeAreaScrollView contentContainerClassName="px-5 pt-4">
        <View className="space-y-4">
          <Text className="text-base text-neutral-900">{tMarket('realEstateTitle')}</Text>
          <BaseInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            hint={tMarket('searchPlaceholder')}
            prefixIcon={<SearchIcon width={20} height={20} />}
            debounceDelay={200}
            debounceAction={handleSearchDebounce}
            debounceOnEmpty={true}
          />
        </View>
      </SafeAreaScrollView>
    </SafeAreaView>
  );
}
