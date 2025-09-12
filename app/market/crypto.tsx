import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useRouter } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';

export default function CryptoScreen() {
  const router = useRouter();
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);

  return (
    <SafeAreaView className="bg-main-background flex-1">
      <PrimaryAppBar title={tMarket('cryptoTitle')} />
      <SafeAreaScrollView contentContainerClassName="px-5 pt-4">
        <Text className="text-base text-neutral-900">Crypto content goes here</Text>
      </SafeAreaScrollView>
    </SafeAreaView>
  );
}
