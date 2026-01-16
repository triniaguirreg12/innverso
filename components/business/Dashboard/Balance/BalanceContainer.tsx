import InfoModalIcon from '@/assets/svg/info-modal.svg';
import InfoIcon from '@/assets/svg/info.svg';
import { ComponentColors } from '@/constants/Colors';
import { dSize } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCurrentBalance, useStocksBalance } from '@/lib/store';
import { formatUsdValue } from '@/utils/format';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';

import Button from '../../../common/Button';
import Modal from '../../../common/Modals/Modal';

type DialogKey = 'current' | 'forStocks';

interface BalanceContainerProps {
  isGraphVisible?: boolean;
}

export default function BalanceContainer({ isGraphVisible = false }: BalanceContainerProps) {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);
  const [activeDialog, setActiveDialog] = useState<DialogKey | null>(null);

  const currentBalance = useCurrentBalance();
  const stocksBalance = useStocksBalance();

  const openDialog = useCallback((key: DialogKey) => {
    setActiveDialog(key);
  }, []);

  const closeDialog = useCallback(() => {
    setActiveDialog(null);
  }, []);
  const isOpen = (key: DialogKey) => activeDialog === key;

  return (
    <View className={`rounded-3xl border border-white bg-black pb-4 ${isGraphVisible ? '-mt-2.5' : 'mt-4'}`}>
      {/* TODO remove pb-4 when top ups are implemented */}
      <View className="px-5 pt-4">
        <Text className="mb-3 text-xl font-medium text-white">{tDashboard('availableBalances')}</Text>
      </View>
      <View className="h-px w-full bg-separator" />
      <View className="px-5">
        <View className="mt-4 flex-row items-center justify-between">
          <Text className="text-sm font-normal text-white">{tDashboard('current')}</Text>
          <Pressable accessibilityRole="button" onPress={() => openDialog('current')}>
            <InfoIcon height={dSize} width={dSize} color={ComponentColors.white} />
          </Pressable>
        </View>
        <Text className="mb-3 text-2xl font-bold text-white">
          {tDashboard('usdValue', {
            value: formatUsdValue(currentBalance, 2, false)
          })}
        </Text>
        <View className="flex-row gap-x-3">
          <View className="flex-1">
            <Button
              title={tDashboard('deposit')}
              intent="secondary"
              onPress={() => router.push(Screens.DEPOSIT_METHODS)}
            />
          </View>
          <View className="flex-1">
            <Button title={tDashboard('withdraw')} onPress={() => router.push(Screens.WITHDRAWAL_METHODS)} />
          </View>
        </View>
      </View>
      {/* TODO uncomment when top ups are implemented 
      <View className="my-4 h-px w-full bg-separator" />
        <View className="px-5 pb-4">
        <View className="flex-row items-center justify-between">
          <Text className="text-sm font-normal text-white">{tDashboard('forStocks')}</Text>
          <Pressable accessibilityRole="button" onPress={() => openDialog('forStocks')}>
            <InfoIcon height={dSize} width={dSize} color={ComponentColors.white} />
          </Pressable>
        </View>
        <Text className="mb-3 text-2xl font-bold text-white">{formatUsdValue(stocksBalance, 2, false)} USD</Text>

        <View className="flex-row gap-x-3">
          <View className="flex-1">
            <Button title={tDashboard('exchange')} intent="secondary" onPress={() => {}} />
          </View>
          <View className="flex-1">
            <Button title={tDashboard('buy')} onPress={() => {}} />
          </View>
        </View>
      </View>
      */}
      <Modal
        visible={isOpen('current')}
        title={tDashboard('modals.current.title')}
        content={tDashboard('modals.current.content')}
        onCancel={closeDialog}
        onAccept={closeDialog}
        showCancelButton
        showAcceptButton
        cancelLabel={tDashboard('modals.current.cancelLabel')}
        acceptLabel={tDashboard('modals.current.acceptLabel')}
        CustomIcon={InfoModalIcon}
      />
      <Modal
        visible={isOpen('forStocks')}
        title={tDashboard('modals.forStocks.title')}
        content={tDashboard('modals.forStocks.content')}
        onCancel={closeDialog}
        onAccept={closeDialog}
        showCancelButton
        showAcceptButton
        cancelLabel={tDashboard('modals.forStocks.cancelLabel')}
        acceptLabel={tDashboard('modals.forStocks.acceptLabel')}
        CustomIcon={InfoModalIcon}
      />
    </View>
  );
}
