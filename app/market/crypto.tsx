import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CryptoScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);

  return (
    <SafeAreaView className="bg-cod-gray flex-1">
      <PrimaryAppBar title={tMarket('cryptoTitle')} />
      <SafeAreaScrollView contentContainerClassName="px-5 pt-4">
        <Text className="text-base text-white">Crypto content goes here</Text>
      </SafeAreaScrollView>
    </SafeAreaView>
  );
}
