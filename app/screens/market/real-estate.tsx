import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import Input from '@/components/common/Input';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import SearchIcon from '@/assets/svg/search.svg';

export function RealEstateScreen() {
  const router = useRouter();
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <SafeAreaView className="bg-main-background flex-1">
      <PrimaryAppBar title={tMarket('title')} onPop={() => router.back()} />
      <SafeAreaScrollView contentContainerClassName="px-5 pt-4">
        <View className="space-y-4">
          <Text className="text-base text-neutral-900">{tMarket('realEstateTitle')}</Text>
          <Input
            placeholder={tMarket('searchPlaceholder')}
            Icon={SearchIcon}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </SafeAreaScrollView>
    </SafeAreaView>
  );
}

export default RealEstateScreen;
