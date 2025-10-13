import background from '@/assets/images/background-1.png';
import ActionDetails from '@/components/business/ActionDetails';
import PrimaryAppBar from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ActionsDetailScreen() {
  const [scrollable, setScrollable] = useState(true);

  const { id, ticker, title } = useLocalSearchParams();
  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1">
        <PrimaryAppBar title={title as string} />
        <SafeAreaScrollView
          contentContainerClassName="px-5 pt-5 space-y-4"
          contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
          scrollable={scrollable}
        >
          <ActionDetails id={id as string} ticker={ticker as string} setScrollable={setScrollable} />
        </SafeAreaScrollView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
