import background from '@/assets/images/background-2.png';
import SearchIcon from '@/assets/svg/search.svg';
import CryptoSummarySection from '@/components/business/Market/CryptoSummarySection';
import { getColumnsForMarketCrypto } from '@/components/business/Market/MarketCryptoColumns';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { BaseInput } from '@/components/common/Input/BaseInput';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_25 } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCrypto } from '@/lib/api/crypto/useCrypto';
import { CryptoMarketData } from '@/lib/types/market';
import { RelativePathString } from 'expo-router';
import { router } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, Text, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CryptoScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const [searchQuery, setSearchQuery] = useState('');
  const { data: cryptoData } = useCrypto();

  const columns = useMemo(() => getColumnsForMarketCrypto(tMarket), [tMarket]);

  const currentData = useMemo(() => {
    if (!cryptoData?.data) return { data: [] };
    return {
      data: cryptoData.data
    };
  }, [cryptoData]);

  const onRowTap = (row: CryptoMarketData) => {
    router.push(Screens.CRYPTO_DETAILS.replace('[id]', row.id) as RelativePathString);
  };

  const handleSearchDebounce = useCallback(
    (q: string) => {
      setSearchQuery(q);
    },
    [currentData]
  );

  const filteredCrypto = useMemo(() => {
    if (!currentData?.data) return [];

    if (!searchQuery.trim()) {
      return currentData.data;
    }

    return currentData.data.filter(
      crypto =>
        crypto.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [currentData?.data, searchQuery]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <PrimaryAppBar title={tMarket('marketTitle')} />
            <View className="flex-1 px-5 pt-4">
              <View className="mb-4 space-y-4">
                <Text className="mb-4 text-xl font-medium text-primary-50">{tMarket('cryptoTitle')}</Text>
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
                <CryptoSummarySection data={filteredCrypto} columns={columns} onRowTap={onRowTap} />
              </SafeAreaScrollView>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
