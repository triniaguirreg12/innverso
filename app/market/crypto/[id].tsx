import background from '@/assets/images/background-1.png';
import CryptoDetails from '@/components/business/CryptoDetails';
import PrimaryAppBar from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CryptoDetailScreen() {
  const [scrollable, setScrollable] = useState(true);

  const { id } = useLocalSearchParams();
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1">
        <PrimaryAppBar title={tMarket('cryptoTitle')} />
        <SafeAreaScrollView
          contentContainerClassName="px-5 pt-5 space-y-4"
          contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
          scrollable={scrollable}
        >
          <CryptoDetails id={id as string} setScrollable={setScrollable} />
        </SafeAreaScrollView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
