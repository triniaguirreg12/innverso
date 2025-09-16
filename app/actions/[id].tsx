import ActionDetails from '@/components/business/ActionDetails';
import PrimaryAppBar from '@/components/common/AppBar/PrimaryAppBar';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ActionsDetailScreen() {
  const [scrollable, setScrollable] = useState(true);

  const { id } = useLocalSearchParams();
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  return (
    <SafeAreaView className="flex-1 bg-main-background">
      <PrimaryAppBar title={tCommon('portfolio')} />
      <SafeAreaScrollView
        contentContainerClassName="px-5 pt-5 space-y-4"
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        scrollable={scrollable}
      >
        <ActionDetails id={id as string} setScrollable={setScrollable} />
      </SafeAreaScrollView>
    </SafeAreaView>
  );
}
